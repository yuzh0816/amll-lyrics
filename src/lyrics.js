// Lyrics for the current track, parsed by AMLL's own parser so word-by-word
// timing (YRC) and plain LRC both work.
//
// Getting the lyrics out of the client is the fiddly part: the renderer's origin
// is orpheus://, a plain fetch to music.163.com has no login cookies, and
// `betterncmFetch` (the native HTTP bridge) answers a relative path with an empty
// body in this build. So the order is: native bridge with an absolute URL, then
// plain fetch with credentials, then the native bridge with a bare path - and the
// first one that returns JSON wins.

import { parseLrc, parseYrc } from '@applemusic-like-lyrics/lyric';

const LYRIC_PATH = '/api/song/lyric';
const NET_EASE = 'https://music.163.com';

async function readBody(response) {
  if (response == null) return '';
  if (typeof response === 'string') return response;
  if (typeof response.text === 'function') return response.text();
  if (typeof response.json === 'function') return JSON.stringify(await response.json());
  if (typeof response.body === 'string') return response.body;
  return String(response);
}

function nativeFetch() {
  const bridge = window.betterncm && window.betterncm.betterncmFetch;
  return typeof bridge === 'function' ? bridge : null;
}

function looksLikeJson(text) {
  const trimmed = String(text || '').trim();
  return trimmed.charAt(0) === '{';
}

/**
 * @param {string} query
 * @param {(attempt: string, result: string) => void} [trace]
 */
async function request(query, trace) {
  const attempts = [
    // The renderer is not subject to cross-origin limits here (the client runs
    // with web security off), so a plain fetch reaches the public lyric endpoint
    // and brings the login cookies along. This is the route that actually works.
    ['fetch-absolute', () => fetch(NET_EASE + query, { credentials: 'include' })]
  ];
  const bridge = nativeFetch();
  if (bridge) {
    // The native bridge answers plugin-relative paths and 404s on absolute app
    // URLs, so it is only a fallback.
    attempts.push(['bridge-relative', () => bridge(query)]);
    attempts.push(['bridge-absolute', () => bridge(NET_EASE + query)]);
  }

  for (const [label, run] of attempts) {
    try {
      const text = await readBody(await run());
      if (trace) trace(label, `${text.length} bytes`);
      if (looksLikeJson(text)) return text;
    } catch (error) {
      if (trace) trace(label, 'threw ' + ((error && error.message) || error));
    }
  }
  throw new Error('no lyric route returned json');
}

function parseJson(text) {
  const trimmed = String(text || '').trim();
  const start = trimmed.indexOf('{');
  if (start < 0) throw new Error('lyric response is not json');
  return JSON.parse(trimmed.slice(start));
}

/** Merge a translation track onto the parsed lines by start time. */
function attachTranslation(lines, translated) {
  if (!translated || !translated.length) return lines;
  const byTime = new Map();
  for (const line of translated) {
    const text = line.words.map((word) => word.word).join('').trim();
    if (text) byTime.set(Math.round(line.startTime), text);
  }
  if (!byTime.size) return lines;
  for (const line of lines) {
    const match = byTime.get(Math.round(line.startTime));
    if (match) line.translatedLyric = match;
  }
  return lines;
}

function parseWordByWord(yrc) {
  if (!yrc) return [];
  try {
    return parseYrc(yrc);
  } catch (error) {
    return [];
  }
}

/**
 * @param {string} songId
 * @param {(attempt: string, result: string) => void} [trace]
 * @returns {Promise<{ lines: import('@applemusic-like-lyrics/core').LyricLine[], source: string, hasTranslation: boolean }>}
 */
export async function fetchLyrics(songId, trace) {
  const query = `${LYRIC_PATH}?id=${encodeURIComponent(songId)}&lv=-1&kv=-1&tv=-1&yv=-1&rv=-1`;
  const payload = parseJson(await request(query, trace));

  const translation = payload.tlyric && payload.tlyric.lyric ? parseLrc(payload.tlyric.lyric) : null;
  const wordByWord = parseWordByWord(payload.yrc && payload.yrc.lyric);
  if (wordByWord.length) {
    attachTranslation(wordByWord, translation);
    return { lines: wordByWord, source: 'yrc', hasTranslation: Boolean(translation) };
  }

  const plain = payload.lrc && payload.lrc.lyric ? parseLrc(payload.lrc.lyric) : [];
  attachTranslation(plain, translation);
  return { lines: plain, source: 'lrc', hasTranslation: Boolean(translation) };
}
