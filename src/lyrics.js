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
const ROUTE_TIMEOUT = 6000;

/** A route that never settles must not leave the view stuck on "loading". */
function withTimeout(promise, ms, label) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(label + ' timed out after ' + ms + 'ms')), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}

function fetchWithTimeout(url) {
  const options = { credentials: 'include' };
  if (typeof AbortController !== 'function') return fetch(url, options);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ROUTE_TIMEOUT);
  return fetch(url, { ...options, signal: controller.signal }).then(
    (response) => {
      clearTimeout(timer);
      return response;
    },
    (error) => {
      clearTimeout(timer);
      throw error;
    }
  );
}

// Measured in the 3.1.23 renderer: a cross-origin `fetch` to music.163.com fails
// with "Failed to fetch" while the very same URL over XMLHttpRequest returns
// 200 + JSON, so XHR is the primary transport here.
function xhrText(url, ms) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    let settled = false;
    const finish = (run) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      run();
    };
    const timer = setTimeout(() => {
      finish(() => {
        try {
          xhr.abort();
        } catch (error) {
          /* already closed */
        }
        reject(new Error('xhr timed out after ' + ms + 'ms'));
      });
    }, ms);
    xhr.open('GET', url, true);
    xhr.withCredentials = true;
    xhr.onload = () => finish(() => resolve(String(xhr.responseText || '')));
    xhr.onerror = () => finish(() => reject(new Error('xhr network error')));
    try {
      xhr.send();
    } catch (error) {
      finish(() => reject(error));
    }
  });
}

async function request(query, trace) {
  const attempts = [
    ['xhr', () => xhrText(NET_EASE + query, ROUTE_TIMEOUT)],
    // Kept as a fallback: other builds may not need the XHR detour.
    ['fetch-absolute', () => fetchWithTimeout(NET_EASE + query)]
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
      const text = await withTimeout(Promise.resolve(run()).then(readBody), ROUTE_TIMEOUT, label);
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

/** Merge an extra lyric track (translation, romanization) onto the lines by time. */
function attachTrack(lines, extra, field) {
  if (!extra || !extra.length) return lines;
  const byTime = new Map();
  for (const line of extra) {
    const text = line.words.map((word) => word.word).join('').trim();
    if (text) byTime.set(Math.round(line.startTime), text);
  }
  if (!byTime.size) return lines;
  for (const line of lines) {
    const match = byTime.get(Math.round(line.startTime));
    if (match) line[field] = match;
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
  const romanization = payload.romalrc && payload.romalrc.lyric ? parseLrc(payload.romalrc.lyric) : null;
  const wordByWord = parseWordByWord(payload.yrc && payload.yrc.lyric);
  if (wordByWord.length) {
    attachTrack(wordByWord, translation, 'translatedLyric');
    attachTrack(wordByWord, romanization, 'romanLyric');
    return {
      lines: wordByWord,
      source: 'yrc',
      hasTranslation: Boolean(translation),
      hasRoman: Boolean(romanization)
    };
  }

  const plain = payload.lrc && payload.lrc.lyric ? parseLrc(payload.lrc.lyric) : [];
  attachTrack(plain, translation, 'translatedLyric');
  attachTrack(plain, romanization, 'romanLyric');
  return {
    lines: plain,
    source: 'lrc',
    hasTranslation: Boolean(translation),
    hasRoman: Boolean(romanization)
  };
}
