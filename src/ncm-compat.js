/**
 * Repair the BetterNCM player APIs on the 3.x client.
 *
 * `betterncm.ncm.getPlaying()` used to walk `window` for a function called
 * `getPlaying` and call it. 2.x clients exposed the player that way; 3.x moved it
 * behind their own native channel, so the walk finds nothing and both
 * `getPlaying()` and `getPlayingSong()` throw `Cannot read property 'data' of
 * null` on every call. `searchForData`/`searchApiFunction`/`findApiFunction` are
 * equally easy to call wrong: they take a *predicate*, and passing a name (which
 * is what most old plugin snippets do) throws inside them.
 *
 * Everything here reaches the same player through InfLink, so the shapes the 2.x
 * API produced are kept and other plugins keep working.
 */

import { getQueue } from './queue.js';

const RETRY_MS = 500;
const RETRY_LIMIT = 120;

const SONG_GETTERS = ['getCurrentSong', 'getCurrentSongInfo', 'getPlayingSong'];

/** The queue in the envelope the old API used: `{ data: [...] }`. */
function getPlayingList() {
  return { data: getQueue() };
}

function inflink() {
  const api = window.InfLinkApi;
  if (!api) return null;
  return SONG_GETTERS.some((name) => typeof api[name] === 'function') ? api : null;
}

function readVia(names) {
  const api = inflink();
  if (!api) return null;
  for (const name of names) {
    if (typeof api[name] !== 'function') continue;
    try {
      const value = api[name]();
      if (value) return value;
    } catch (error) {
      /* try the next spelling */
    }
  }
  return null;
}

/**
 * InfLink reports the song with its own field names (songName/authorName/ncmId).
 * Plugins written against 2.x read id/name/artist, so both spellings are kept.
 */
function normalize(raw) {
  if (!raw) return null;
  const song = Object.assign({}, raw);
  song.id = raw.id || raw.ncmId || raw.trackId || null;
  song.name = raw.name || raw.songName || '';
  song.duration = raw.duration || raw.dt || 0;
  song.artist = raw.artist || raw.authorName || '';
  song.album = raw.album || raw.albumName || '';
  song.picUrl = raw.picUrl || raw.cover || '';
  return song;
}

/** Current song in the client's own shape, or null while nothing is playing. */
function readSong() {
  return normalize(readVia(SONG_GETTERS));
}

function readStatus() {
  return readVia(['getPlaybackStatus', 'getStatus']);
}

/** `{ data, from }`, the object 2.x shipped as the raw native result. */
function getPlaying() {
  const song = readSong();
  if (!song) return null;
  return { data: song, from: { fm: false } };
}

function getPlayingSong() {
  const song = readSong();
  if (!song) return null;
  return {
    id: song.id,
    title: song.name,
    type: 'normal',
    alias: song.alias || song.alia || [],
    artist: song.artist || '',
    album: song.album || ''
  };
}

/** The lookup helpers accept a predicate; treat a string as "named like this". */
function asPredicate(input) {
  if (typeof input === 'function') return input;
  const name = String(input);
  return function matches(value) {
    try {
      if (typeof value === 'function') {
        return value.name === name || String(value).indexOf(name) >= 0;
      }
      return value !== null && typeof value === 'object' && name in value;
    } catch (error) {
      return false;
    }
  };
}

function wrap(original) {
  if (typeof original !== 'function') return original;
  return function guarded() {
    const args = Array.prototype.slice.call(arguments);
    if (args.length) args[0] = asPredicate(args[0]);
    try {
      return original.apply(this, args);
    } catch (error) {
      return args[0] && typeof args[0] === 'function' && arguments.length > 1 ? [] : null;
    }
  };
}

function patch() {
  const ncm = window.betterncm && window.betterncm.ncm;
  if (!ncm) return false;
  if (ncm.__bnPlayerCompat) return true;

  // Only claim the slots the framework cannot serve; a future framework that
  // finds the real native call keeps working.
  let nativePlaying = null;
  try {
    nativePlaying = ncm.getPlaying();
  } catch (error) {
    nativePlaying = null;
  }
  if (nativePlaying) return true;

  ncm.getPlaying = getPlaying;
  ncm.getPlayingSong = getPlayingSong;

  ncm.searchForData = wrap(ncm.searchForData);
  ncm.searchApiFunction = wrap(ncm.searchApiFunction);
  ncm.findApiFunction = wrap(ncm.findApiFunction);

  const findNative = ncm.findNativeFunction;
  if (typeof findNative === 'function') {
    ncm.findNativeFunction = function findNativeFunction(source, hints) {
      try {
        return findNative.call(ncm, source, hints || []);
      } catch (error) {
        return undefined;
      }
    };
  }

  // Useful to plugins that want the transport state next to the song.
  ncm.getPlaybackStatus = readStatus;
  // The play queue lives in the client's store, not behind a native call; the
  // reader in src/queue.js finds it. Same envelope as the other accessors.
  ncm.getPlayingList = getPlayingList;
  ncm.__bnPlayerCompat = true;

  if (typeof ncm.addEventListener !== 'function' && inflink()) {
    ncm.addEventListener = function addEventListener(type, listener) {
      const api = inflink();
      if (api && typeof api.addEventListener === 'function') api.addEventListener(type, listener);
    };
  }
  return true;
}

/** Patch as soon as both `betterncm` and InfLink exist. */
export function installNcmCompat() {
  if (patch()) return;
  let attempts = 0;
  const timer = setInterval(() => {
    attempts += 1;
    if (patch() || attempts > RETRY_LIMIT) clearInterval(timer);
  }, RETRY_MS);
}
