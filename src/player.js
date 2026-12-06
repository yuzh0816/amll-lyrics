// Thin bridge over whatever the client exposes for "what is playing" and "how far
// into it we are".
//
// What this build of the client actually offers, checked against a live renderer:
//   * `betterncm.ncm.getPlayingSong()` returns the current track, or null while
//     nothing plays;
//   * there is no <audio>/<video> element to read - audio is decoded outside the
//     renderer;
//   * `betterncm.ncm.getPlaying()` throws while idle and carries `data.progress`
//     in milliseconds once something plays.
//
// So progress comes from the framework and is interpolated with the wall clock
// between samples, which keeps the karaoke timing smooth without polling fast.

const SAMPLE_INTERVAL = 500;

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

function normaliseSong(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const id = raw.id || raw.songId || '';
  if (!id) return null;

  const artists = raw.artists || raw.ar || raw.artist || raw.singers;
  let names = '';
  if (Array.isArray(artists)) {
    names = artists
      .map((artist) => (artist && (artist.name || artist.nickname)) || '')
      .filter(Boolean)
      .join('/');
  } else if (typeof artists === 'string') {
    names = artists;
  } else if (artists && typeof artists === 'object') {
    names = firstString(artists.name, artists.nickname);
  }

  const album = raw.album || raw.al || {};
  const cover = firstString(
    album.picUrl, album.picUrl_300, album.picUrl_130, raw.picUrl, raw.cover, raw.imgUrl
  );

  return {
    id: String(id),
    name: firstString(raw.name, raw.songName, raw.title) || '未知歌曲',
    artists: names,
    album: firstString(album.name, raw.albumName),
    cover,
    durationMs: Number(raw.duration || raw.dt || raw.interval || 0)
  };
}

/** No <audio>/<video> in this client, but keep the path for other builds. */
function readMediaElement() {
  const element = document.querySelector('audio, video');
  if (!element) return null;
  const time = Number(element.currentTime);
  if (!Number.isFinite(time) || time <= 0) return null;
  const duration = Number.isFinite(element.duration) ? element.duration * 1000 : 0;
  return {
    positionMs: time * 1000,
    playing: !element.paused && !element.ended,
    durationMs: duration
  };
}

function readFrameworkPlaying() {
  const api = ncm();
  if (!api || typeof api.getPlaying !== 'function') return null;
  let state = null;
  try {
    state = api.getPlaying();
  } catch (error) {
    // Throws while idle ("Cannot read property 'data' of null").
    return null;
  }
  const data = state && state.data;
  if (!data) return null;
  const progress = Number(data.progress || data.position || data.currentTime || 0);
  const duration = Number(data.duration || data.dt || 0);
  if (!progress && !duration) return null;
  return {
    positionMs: progress,
    playing: typeof data.playing === 'boolean' ? data.playing : !data.paused,
    durationMs: duration
  };
}

export function createPlayerBridge() {
  let song = null;
  let sample = { positionMs: 0, playing: false, durationMs: 0 };
  let sampledAt = 0;
  let timer = 0;

  function sampleNow() {
    const state = readMediaElement() || readFrameworkPlaying();
    if (state) sample = state;
    sampledAt = performance.now();
  }

  function poll() {
    const api = ncm();
    let next = null;
    try {
      next = api && typeof api.getPlayingSong === 'function' ? normaliseSong(api.getPlayingSong()) : null;
    } catch (error) {
      next = null;
    }
    if ((next && next.id) !== (song && song.id)) {
      song = next && next.id ? next : null;
      sample = { positionMs: 0, playing: false, durationMs: song ? song.durationMs : 0 };
    }
    sampleNow();
  }

  return {
    start() {
      poll();
      timer = setInterval(poll, SAMPLE_INTERVAL);
    },
    stop() {
      clearInterval(timer);
      timer = 0;
    },
    get song() {
      return song;
    },
    /** Progress right now, interpolated from the last sample. */
    get positionMs() {
      const elapsed = sample.playing ? performance.now() - sampledAt : 0;
      const duration = sample.durationMs || (song && song.durationMs) || 0;
      const position = sample.positionMs + elapsed;
      return duration ? Math.min(position, duration) : position;
    },
    get playing() {
      return sample.playing;
    },
    get durationMs() {
      return sample.durationMs || (song && song.durationMs) || 0;
    },
    /** Force a fresh read, e.g. right after a seek or a track change. */
    resample: sampleNow
  };
}
