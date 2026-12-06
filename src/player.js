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
// Without InfLink the plugin still shows lyrics, it just cannot follow playback.

const SAMPLE_INTERVAL = 250;
const INFLINK_WAIT = 500;
const INFLINK_TRIES = 40;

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
  let sampledAt = 0;
  let timer = 0;
  let infLink = null;
  let stopWatching = () => {};

  let statusText = '';
  // How many samples in a row moved forward while the client claimed to be
  // paused. One is normal right after a pause (the previous sample was taken up
  // to SAMPLE_INTERVAL ago); two in a row means the track really is playing and
  // the client's status is stale.
  let advanceStreak = 0;
  let lastDelta = 0;
  let lastAdvanced = false;
  // InfLink keeps answering with the state it had before a command for a while:
  // right after the page's pause button it still says "Playing" for one sample,
  // which used to flip the button pause -> play -> pause. For a moment after a
  // command the command wins over whatever the sampler reads back.
  let holdValue = false;
  let holdUntil = 0;
  const HOLD_MS = 900;

  /** Progress right now, interpolated from the last sample. */
  function currentPosition() {
    const elapsed = sample.playing ? performance.now() - sampledAt : 0;
    const duration = sample.durationMs || (song && song.durationMs) || 0;
    const position = sample.positionMs + elapsed;
    return duration ? Math.min(position, duration) : position;
  }

  function apply(state) {
    if (!state || !state.song) {
      if (song) {
        song = null;
        sample = { positionMs: 0, playing: false, durationMs: 0 };
      }
      return;
    }
    const changed = state.song.id !== (song && song.id) || state.song.name !== (song && song.name);
    // The client's own play state is not always published (the 3.1.23 build sits
    // on a stale "Paused"), but the timeline keeps moving while a track plays, so
    // forward jumps between samples are proof enough - once they repeat.
    const advanced = state.positionMs - sample.positionMs > SAMPLE_INTERVAL / 2;
    advanceStreak = advanced ? advanceStreak + 1 : 0;
    lastDelta = state.positionMs - sample.positionMs;
    lastAdvanced = advanced;
    const held = performance.now() < holdUntil;
    if (held) advanceStreak = 0;
    const playing = held
      ? holdValue
      : state.playing || (advanceStreak >= 2 && state.song.id === (song && song.id));
    // Pausing stops the interpolation at once, which would otherwise rewind the
    // page by however long ago the last sample was taken. Seeks are much larger
    // than that, so they still go through.
    const projected = playing ? state.positionMs : Math.max(state.positionMs, currentPosition());
    song = state.song;
    statusText = state.statusText || '';
    sample = {
      positionMs: Math.abs(projected - state.positionMs) < 1500 ? projected : state.positionMs,
      playing,
      durationMs: state.durationMs
    };
    sampledAt = performance.now();
    if (changed) song.changedAt = performance.now();
  }

  function sampleNow() {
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

  function onInfLinkEvent() {
    sampleNow();
  }

  function attach(api) {
    infLink = api;
    try {
      api.addEventListener('songChange', onInfLinkEvent);
      api.addEventListener('playStateChange', onInfLinkEvent);
    } catch (error) {
      /* events are an optimisation; polling still works */
    }
    sampleNow();
  }

  return {
    get statusText() {
      return statusText;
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
    holdPlaying(value) {
      holdValue = Boolean(value);
      holdUntil = performance.now() + HOLD_MS;
      advanceStreak = 0;
      lastDelta = 0;
      sample = { positionMs: sample.positionMs, playing: holdValue, durationMs: sample.durationMs };
      sampledAt = performance.now();
    },
    /** Progress right now, interpolated from the last sample. */
    get positionMs() {
      return currentPosition();
    },
    get playing() {
      // Inside one sampling window the page needs a live answer, not the last one.
      return sample.playing;
    },
    /** Why the sampler thinks the track is playing; only for the diagnostic. */
    get debug() {
      return { streak: advanceStreak, delta: Math.round(lastDelta), advanced: lastAdvanced };
    },
    get durationMs() {
      return sample.durationMs || (song && song.durationMs) || 0;
    },
    /** Force a fresh read, e.g. right after a seek or a track change. */
    resample: sampleNow
  };
}
