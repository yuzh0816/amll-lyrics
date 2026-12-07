// Where the current track and its playback position come from.
//
// Measured against a live 3.1.23 renderer, not assumed:
//   * `betterncm.ncm.getPlayingSong()` returns null and `getPlaying()` throws even
//     while music is playing - those BetterNCM hooks do not match this client
//     build, so they are only a fallback;
//   * there is no <audio>/<video> element and no iframe: audio is decoded outside
//     the renderer, so the DOM cannot be scraped for a position;
//   * the InfLink plugin (https://github.com/InfLink-rs) exposes a stable state
//     API on `window.InfLinkApi` with the song, its NetEase id, the position and
//     the play state. That is the primary source here.
//
// The reported position arrives in coarse bursts - it can repeat the same value
// for hundreds of milliseconds and then jump forward - so the raw number is never
// handed to the page. A monotonic clock is kept here and slewed towards each
// report (see `clockReport`): feeding the reports straight through made the lyric
// player treat every repeat as a seek and snap its scroll, which is what made
// line changes look like they stop, jump, stop.
//
// The same goes for the play state: the getters lag by up to one poll, and on
// 3.1.23 the `playStateChange` event only fires for some transitions, so the
// 150 ms poll is the real source and the event stream only shortens the wait
// when it does fire.
//
// Without InfLink the plugin still shows lyrics, it just cannot follow playback.

import { getStore } from './queue.js';

const SAMPLE_INTERVAL = 100;
const INFLINK_WAIT = 500;
const INFLINK_TRIES = 40;

// A reported position further than this from the page's clock is a seek, and is
// followed immediately; anything smaller is a drift correction.
const JUMP_MS = 1200;
// The share of a drift correction that is applied per report. The reported
// position from the client is a few hundred milliseconds stale or repetitive,
// so it is never written straight into the page: the lyric player treats a
// backwards time jump as a seek and snaps its scroll animation, which is what
// made line changes look like they stop and go.
const SLEW = 0.3;


function ncm() {
  const api = window.betterncm;
  return api && api.ncm ? api.ncm : null;
}

function firstString() {
  for (let index = 0; index < arguments.length; index += 1) {
    const value = arguments[index];
    if (typeof value === 'string' && value) return value;
  }
  return '';
}

/** InfLink may load after this script, so wait for it instead of giving up. */
function createInfLinkWatcher(onReady) {
  let timer = 0;
  let tries = 0;
  function stop() {
    if (timer) clearInterval(timer);
    timer = 0;
  }
  function check() {
    const api = window.InfLinkApi;
    if (api && typeof api.getCurrentSong === 'function') {
      stop();
      onReady(api);
      return;
    }
    tries += 1;
    if (tries * INFLINK_WAIT >= INFLINK_TRIES * INFLINK_WAIT) stop();
  }
  check();
  if (!timer && !(window.InfLinkApi && window.InfLinkApi.getCurrentSong)) {
    timer = setInterval(check, INFLINK_WAIT);
  }
  return stop;
}

function normaliseSong(raw) {
  if (!raw || typeof raw !== 'object') return null;

  const id = raw.id || raw.songId || raw.ncmId || raw.trackId || '';
  const name = firstString(raw.name, raw.songName, raw.title);
  if (!id && !name) return null;

  const album = raw.album || raw.al || {};
  const cover = raw.cover && typeof raw.cover === 'object' ? raw.cover.url : raw.cover;
  let artists = raw.artists || raw.ar || raw.artist || raw.singers || raw.authorName;
  if (Array.isArray(artists)) {
    artists = artists
      .map((artist) => (artist && (artist.name || artist.nickname)) || '')
      .filter(Boolean)
      .join('/');
  } else if (artists && typeof artists === 'object') {
    artists = firstString(artists.name, artists.nickname);
  }

  return {
    id: id ? String(id) : '',
    name: name || '未知歌曲',
    artists: typeof artists === 'string' ? artists : '',
    album: firstString(album.name, raw.albumName),
    cover: firstString(cover, raw.picUrl, album.picUrl, raw.imgUrl),
    durationMs: Number(raw.duration || raw.durationMs || raw.dt || album.duration || 0)
  };
}

function songFromTitle() {
  // The window title mirrors the playbar ("歌名 - 歌手"); no id, so lyrics can
  // only be looked up by search.
  const title = String(document.title || '').trim();
  if (!title || title === '网易云音乐') return null;
  const separator = title.lastIndexOf(' - ');
  if (separator <= 0) return { id: '', name: title, artists: '', album: '', cover: '', durationMs: 0 };
  return {
    id: '',
    name: title.slice(0, separator).trim(),
    artists: title.slice(separator + 3).trim(),
    album: '',
    cover: '',
    durationMs: 0
  };
}

// InfLink reports the transport state in whichever shape the client exposes it:
// a boolean, a number, an object, or a word. Anything that is not clearly paused
// counts as playing, so a karaoke line cannot get stuck on a stale value.
function parsePlaying(raw) {
  if (typeof raw === 'boolean') return raw;
  if (typeof raw === 'number') return raw === 1;
  if (raw && typeof raw === 'object') {
    return parsePlaying(raw.playing ?? raw.isPlaying ?? raw.playingState ?? raw.status ?? raw.state);
  }
  const text = String(raw || '').trim().toLowerCase();
  if (!text) return false;
  if (/pause|paused|stop|stopped|idle|none|false|^0$/.test(text)) return false;
  return /play|playing|resum|true|^1$/.test(text);
}

function readInfLink(api) {
  let rawSong = null;
  let timeline = null;
  let status = '';
  try {
    rawSong = api.getCurrentSong();
  } catch (error) {
    rawSong = null;
  }
  try {
    timeline = api.getTimeline();
  } catch (error) {
    timeline = null;
  }
  try {
    const raw = typeof api.getPlaybackStatus === 'function' ? api.getPlaybackStatus() : api.playing;
    status = raw;
  } catch (error) {
    status = '';
  }

  const song = normaliseSong(rawSong);
  if (!song) return { song: null, positionMs: 0, playing: false, durationMs: 0 };

  const position = Number(timeline && (timeline.currentTime ?? timeline.position)) || 0;
  const duration = Number(timeline && (timeline.totalTime ?? timeline.duration)) || song.durationMs;
  return {
    song,
    positionMs: position,
    playing: parsePlaying(status),
    statusText: String(status),
    durationMs: duration || song.durationMs
  };
}

function readBetterNcm() {
  const api = ncm();
  if (!api) return null;
  let rawSong = null;
  try {
    rawSong = typeof api.getPlayingSong === 'function' ? api.getPlayingSong() : null;
  } catch (error) {
    rawSong = null;
  }
  let data = null;
  try {
    const state = typeof api.getPlaying === 'function' ? api.getPlaying() : null;
    data = state && state.data;
  } catch (error) {
    data = null;
  }
  const song = normaliseSong(rawSong);
  const position = Number(data && (data.progress || data.position)) || 0;
  if (!song) return null;
  return {
    song,
    positionMs: position,
    playing: Boolean(data && (typeof data.playing === 'boolean' ? data.playing : !data.paused)),
    durationMs: Number(data && data.duration) || song.durationMs
  };
}

export function createPlayerBridge() {
  let song = null;
  let sample = { positionMs: 0, playing: false, durationMs: 0 };
  let timer = 0;
  let infLink = null;
  let stopWatching = () => {};

  let statusText = '';

  // The page's own clock. The client reports progress in bursts: the native
  // progress event fires a few times a second, the poll can read the same value
  // twice and then jump, and the play state the getters return is stale on this
  // build. So the position handed to the page is produced here, from a
  // monotonic clock that is nudged towards each report, and the play state comes
  // from the event stream.
  let clockPos = 0;
  let clockAt = 0;
  let playingNow = false;
  // Last play state the client sent through its event stream; null until it
  // sends one, in which case the old heuristics still apply.
  let eventPlaying = null;
  let driftMs = 0;
  let rewindMs = 0;

  // How many samples in a row moved forward. Logged with the state, not used to
  // decide it: right after a pause the client keeps reporting a moving position
  // for ~300 ms while its audio fades out, and treating that as "still playing"
  // flipped the page back to the play icon for half a second.
  let advanceStreak = 0;
  let lastAdvanceAt = 0;
  let lastRawPosition = -1;
  // Last transport word the client answered with. Logged when it changes: it is
  // the only record of when the client itself reacted to a command.
  let lastStatusWord = null;
  let lastDelta = 0;
  let lastAdvanced = false;
  // InfLink keeps answering with the state it had before a command for a while:
  // right after the page's pause button it still says "Playing" for one sample,
  // which used to flip the button pause -> play -> pause. For a moment after a
  // command the command wins over whatever the sampler reads back.
  let holdValue = false;
  let holdUntil = 0;
  const HOLD_MS = 300;

  /** Progress right now, read off the clock. */
  function clockRead() {
    const duration = sample.durationMs || (song && song.durationMs) || 0;
    const value = playingNow ? clockPos + (performance.now() - clockAt) : clockPos;
    if (value < 0) return 0;
    return duration ? Math.min(value, duration) : value;
  }

  /**
   * Move the clock towards a reported position. Going backwards is what breaks
   * the lyric animation - the player treats it as a seek and snaps - so while
   * playing a lagging report is simply ignored: the clock catches up by itself.
   */
  function clockReport(ms, hard) {
    const target = Math.max(0, Number(ms) || 0);
    const before = clockRead();
    const now = performance.now();
    if (hard || Math.abs(target - before) > JUMP_MS) {
      clockPos = target;
      clockAt = now;
      driftMs = Math.round(target - before);
      rewindMs = 0;
      return;
    }
    const error = target - before;
    if (error < 0) {
      rewindMs = Math.round(-error);
      return;
    }
    rewindMs = 0;
    if (error < 1) {
      driftMs = 0;
      return;
    }
    clockPos = before + error * SLEW;
    clockAt = now;
    driftMs = Math.round(error * SLEW);
  }

  /** Freeze or resume the clock at the position it currently shows. */
  function clockSetPlaying(next) {
    if (next === playingNow) return;
    const at = clockRead();
    playingNow = next;
    clockPos = at;
    clockAt = performance.now();
  }

  function apply(state) {
    if (!state || !state.song) {
      if (song) {
        song = null;
        sample = { positionMs: 0, playing: false, durationMs: 0 };
        playingNow = false;
        clockPos = 0;
        clockAt = performance.now();
        eventPlaying = null;
      }
      return;
    }
    const changed = state.song.id !== (song && song.id) || state.song.name !== (song && song.name);
    const advanced = state.positionMs - sample.positionMs > SAMPLE_INTERVAL / 2;
    advanceStreak = advanced ? advanceStreak + 1 : 0;
    lastDelta = state.positionMs - sample.positionMs;
    lastAdvanced = advanced;

    const held = performance.now() < holdUntil;
    if (held) advanceStreak = 0;

    const now = performance.now();
    const moving = state.positionMs > lastRawPosition + 20;
    if (moving || changed) lastAdvanceAt = now;
    lastRawPosition = state.positionMs;

    // The store is the authority as long as it answers; the published status is a
    // fallback for when it cannot be read. Waiting for the confirmation instead of
    // falling back to the lagging status is what stops the page from flipping back
    // to "playing" right after a command.
    const store = confirmedStorePlayState(now);
    let playing;
    if (held) playing = holdValue;
    else if (store.value !== null) playing = store.value;
    else if (store.readable) playing = playingNow;
    else if (eventPlaying === true || state.playing) playing = true;
    else playing = false;

    song = state.song;
    statusText = state.statusText || '';
    if (statusText !== lastStatusWord) {
      lastStatusWord = statusText;
      if (onDiagnosticHook) onDiagnosticHook({ event: 'raw-status', word: statusText, playing: state.playing });
    }
    sample = { positionMs: state.positionMs, playing, durationMs: state.durationMs };
    if (changed) song.changedAt = performance.now();
    const resumed = playing && !playingNow;
    clockSetPlaying(playing);
    clockReport(state.positionMs, changed || resumed);
  }




  /**
   * The play state the client's own transport is drawn from.
   *
   * Its published status is refreshed on a one second timer, so a keyboard pause
   * takes about that long to show up there. Its redux store flips playingState
   * (1 = paused, 2 = playing) as soon as the native player reports, several hundred
   * milliseconds earlier, but it also flickers while a stream rebuffers.
   */
  function storePlayState() {
    const store = getStore();
    if (!store) return null;
    let playing = null;
    try {
      playing = store.getState().playing;
    } catch (error) {
      return null;
    }
    const state = playing && playing.playingState;
    if (state === 2) return true;
    if (state === 1) return false;
    return null;
  }

  let storeWatchTimer = 0;
  let lastStoredSong = '';
  let sampling = false;
  let storeCandidate = null;
  let storeCandidateAt = 0;
  let storeCandidateSince = 0;

  // Reading the store costs nothing, so it is watched far more often than the
  // client is asked anything. Two readings 16 ms apart are enough to rule out a
  // single spurious sample, so a pause reaches the page ~30 ms after the store
  // flips.
  const STORE_WATCH_MS = 16;
  const STORE_CONFIRM_MS = 32;

  /**
   * The store value, once two readings have agreed.
   *
   * `readable` says whether the store answered at all, so a caller can wait for a
   * confirmation instead of falling back to the client's slow status. A single
   * spurious sample therefore never reaches the page, and nothing contradicts a
   * value that is still being confirmed.
   */
  function confirmedStorePlayState(now) {
    const value = storePlayState();
    if (value === null) {
      storeCandidate = null;
      storeCandidateSince = 0;
      return { value: null, readable: false };
    }
    if (value !== storeCandidate) {
      if (storeCandidate !== null && onDiagnosticHook) {
        onDiagnosticHook({ event: 'store-raw', value: value });
      }
      storeCandidate = value;
      storeCandidateAt = now;
    }
    storeCandidateSince = now - storeCandidateAt;
    return {
      value: storeCandidateSince >= STORE_CONFIRM_MS ? value : null,
      readable: true
    };
  }

  /** The song the client itself considers current, or '' when it cannot be read. */
  function storeSongId() {
    const store = getStore();
    if (!store || typeof store.getState !== "function") return '';
    try {
      const state = store.getState();
      const playing = state && state.playing;
      const current = playing && (playing.curPlaying || playing.playingSong);
      return String((current && (current.id || current.songId)) || '');
    } catch (error) {
      return '';
    }
  }

  /** Apply a confirmed store value the moment it is seen, without waiting for the sampler. */
  function watchStore() {
    if (storeWatchTimer) return;
    storeWatchTimer = setInterval(() => {
      const now = performance.now();
      const storedSong = storeSongId();
      if (storedSong && storedSong !== lastStoredSong) {
        lastStoredSong = storedSong;
        // Skip the wait for the next 100 ms tick: the client already knows.
        if (!sampling) {
          sampling = true;
          try {
            sampleNow();
          } finally {
            sampling = false;
          }
        }
      }
      const state = confirmedStorePlayState(now);
      if (now < holdUntil) {
        // a command of ours stays in force until the client agrees with it
        if (state.value !== null && state.value === holdValue) holdUntil = now;
        return;
      }
      if (state.value === null || state.value === playingNow) return;
      clockSetPlaying(state.value);
      if (onDiagnosticHook) onDiagnosticHook({ event: 'store-apply', value: state.value });
    }, STORE_WATCH_MS);
  }

  function sampleNow() {
    watchStore();
    if (infLink) {
      apply(readInfLink(infLink));
      return;
    }
    const fallback = readBetterNcm();
    if (fallback) {
      apply(fallback);
      return;
    }
    const titled = songFromTitle();
    if (titled) {
      apply({ song: titled, positionMs: sample.positionMs, playing: sample.playing, durationMs: sample.durationMs });
    } else {
      apply(null);
    }
  }

  function onPlayStateEvent(detail) {
    const next = parsePlaying(detail);
    // A command of ours is still in force, and this event is the state from before
    // it: the store watcher releases the hold once the client really agrees, and the
    // hold expires on its own otherwise. Acting on the event here would make the page
    // flicker back for the ~100 ms the client needs to catch up.
    if (performance.now() < holdUntil) return;
    eventPlaying = next;
    clockSetPlaying(next);
    if (onDiagnosticHook) {
      onDiagnosticHook({ event: 'state', playing: next, at: Math.round(clockRead()) });
    }
    // The song and the duration still come from the getters.
    sampleNow();
  }

  function onProgressEvent(detail) {
    const value = detail && (detail.currentMs ?? detail.currentTime ?? detail.position);
    if (value === undefined || value === null) return;
    const ms = Number(value);
    if (!Number.isFinite(ms)) return;
    clockReport(ms, false);
  }

  function onSeekEvent(detail) {
    const value = detail && (detail.position ?? detail.currentMs ?? detail.currentTime);
    if (value === undefined || value === null) return;
    const ms = Number(value);
    if (!Number.isFinite(ms)) return;
    clockReport(ms, true);
  }

  let onDiagnosticHook = null;

  function attach(api) {
    infLink = api;
    try {
      api.addEventListener('songChange', sampleNow);
      api.addEventListener('playStateChange', onPlayStateEvent);
      api.addEventListener('progressUpdate', onProgressEvent);
      api.addEventListener('seekUpdate', onSeekEvent);
      if (onDiagnosticHook) onDiagnosticHook({ event: 'events', ok: true });
    } catch (error) {
      if (onDiagnosticHook) {
        onDiagnosticHook({ event: 'events', ok: false, error: String(error && error.message) });
      }
    }
    sampleNow();
  }

  return {
    get statusText() {
      return statusText;
    },
    /** The page's diagnostic sink, so the event path can be seen in the log. */
    setDiagnostic(handler) {
      onDiagnosticHook = typeof handler === 'function' ? handler : null;
    },
    start() {
      sampleNow();
      stopWatching = createInfLinkWatcher((api) => {
        attach(api);
        sampleNow();
      });
      timer = setInterval(sampleNow, SAMPLE_INTERVAL);
    },
    stop() {
      clearInterval(timer);
      timer = 0;
      stopWatching();
    },
    get song() {
      return song;
    },
    /**
     * Called right after the page issued a play/pause command: makes that value
     * authoritative for HOLD_MS, so a stale read-back cannot flip the icons back.
     */
    holdPlaying(value, durationMs) {
      holdValue = Boolean(value);
      holdUntil = performance.now() + (durationMs || HOLD_MS);
      advanceStreak = 0;
      lastDelta = 0;
      eventPlaying = null;
      clockSetPlaying(holdValue);
    },
    /** Progress right now, read off the clock. */
    get positionMs() {
      return clockRead();
    },
    get playing() {
      return playingNow;
    },
    /** Why the clock did what it did; only for the diagnostic. */
    get debug() {
      return {
        streak: advanceStreak,
        stall: Math.round(performance.now() - lastAdvanceAt),
        delta: Math.round(lastDelta),
        advanced: lastAdvanced,
        drift: driftMs,
        rewind: rewindMs
      };
    },
    get durationMs() {
      return sample.durationMs || (song && song.durationMs) || 0;
    },
    /** Force a fresh read, e.g. right after a seek or a track change. */
    resample: sampleNow
  };
}
