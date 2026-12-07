// The lyric page.
//
// The page itself is AMLL Player's own lyric view: the bundle from src/amll-ui.js
// mounts `PrebuiltLyricPlayer`, which renders the cover, the track info, the
// transport, the progress bar and the lyric player exactly as AMLL Player does.
// The plugin around it only supplies state and a way out:
//   * a close button, because the view lives inside the client rather than in its
//     own window;
//   * the lyric fetch, since the client is the one that knows the song;
//   * a frame loop that pushes playback position and play state into the page.
//
// The layer stops 72px above the bottom so the client's own playbar stays visible
// and usable underneath.

import { loadAmll } from './amll-loader.js';
import { fetchLyrics } from './lyrics.js';
import { createUiBridge } from './ui.js';
import { createPlaylist } from './playlist.js';

const OPEN_CLASS = 'amll-open';
const SHOWN_CLASS = 'amll-shown';
const SLIDING_CLASS = 'amll-sliding';

export function createOverlay(options) {
  const { bridge, onDiagnostic, onOpenSettings } = options;

  let root = null;
  let host = null;
  let bandRegion = null;
  let statusNode = null;
  let ui = null;
  let frame = 0;
  let lastFrameAt = 0;
  let lastPositionSent = -1;
  let closeTimer = 0;
  let slideTimer = 0;
  let animScale = 1;
  let lastTransportAt = 0;
  let lastPushAt = 0;
  let frames = 0;
  let frameWindowStart = 0;
  let tickWork = 0;
  let lastFrameStamp = 0;
  let maxGap = 0;
  let pushes = 0;
  let lastPlaying = null;
  // set while the play button is clicked on purpose to borrow its animation, so the
  // click does not also send a play/pause command
  let suppressTransportClick = false;
  let transportCommandAt = 0;
  let playing = false;
  let loadedSongId = '';
  // The id currently loading, or the one that already failed: without this the
  // frame loop restarts the request every frame and no result is ever shown.
  let activeSongId = '';
  let loadToken = 0;
  let playlist = null;
  let loadedLines = [];
  let pendingSettings = null;

  function el(tag, className, parent) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (parent) parent.appendChild(node);
    return node;
  }

  function build() {
    root = el('div', 'amll-root');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'AMLL 歌词');

    host = el('div', 'amll-ui', root);
    // The client moves its window from the title bar through the browser's own
    // app-region handling, which needs a hit-testable element that asks for it.
    // See .amll-band-region in style.css.
    bandRegion = el('div', 'amll-band-region', root);
    statusNode = el('div', 'amll-status', root);

    // The queue panel is the plugin's; the page owns the button that opens it.
    playlist = createPlaylist({
      onDiagnostic,
      onClose: () => {
        if (ui && ui.ready) ui.setPlaylistOpened(false);
      }
    });
    root.appendChild(playlist.element);

    // AMLL Player closes the queue when the page behind it is clicked; the queue
    // button itself is left alone so it keeps toggling.
    host.addEventListener(
      'pointerdown',
      (event) => {
        if (!playlist || !playlist.open) return;
        const target = event.target;
        if (!target || !target.closest) return;
        // The panel's rows, its scrollbar and its own close button are not "outside":
        // closing on their pointerdown removed the click they were about to receive,
        // which made the queue feel dead to the mouse.
        if (target.closest('.amll-playlist')) return;
        if (target.closest('[aria-label="播放列表"]')) return;
        playlist.setOpen(false, 'outside');
        if (ui && ui.ready) ui.setPlaylistOpened(false);
      },
      true
    );

    document.body.appendChild(root);
  }

  function ensureUi() {
    if (ui && ui.ready) return Promise.resolve(ui);
    if (!root) build();
    if (!ui) {
      ui = createUiBridge({
        onDiagnostic,
        onClose: () => closeOverlay(),
        onOpenSettings: () => onOpenSettings && onOpenSettings(),
        // InfLink exposes the two halves separately; the page has one toggle.
        onPlayOrPause: () => commandPlayPause(),
        onNext: () => {
          beginSongSwitch();
          callInfLink('next');
        },
        onPrevious: () => {
          beginSongSwitch();
          callInfLink('previous');
        },
        onSeek: (position) => {
          callInfLink('seekTo', position);
          bridge.resample();
        },
        onToggleShuffle: () => callInfLink('toggleShuffle'),
        onCycleRepeat: () => callInfLink('toggleRepeat'),
        onVolume: (volume) => callInfLink('setVolume', volume)
      });
    }
    return loadAmll()
      .then((bundle) => {
        ui.mount(host, bundle);
        ui.applySettings(pendingSettings || {});
        if (host) host.removeAttribute('data-empty');
        ui.set({ hideLyricViewAtom: false });
        ui.onPlaylistChange((open) => {
          if (playlist) playlist.setOpen(open);
        });
        // The page mounts empty: everything the plugin knows has to be pushed
        // into it once the component tree exists.
        setTrack(bridge.song);
        if (loadedLines.length) ui.setLines(loadedLines);
        lastPlaying = null;
        lastPositionSent = -1;
        pushPlaybackState(true);
        syncTransport();
        return ui;
      })
      .catch((error) => {
        if (statusNode) statusNode.textContent = '歌词组件加载失败';
        if (onDiagnostic) {
          onDiagnostic({ event: 'bundle-failed', error: String((error && error.message) || error) });
        }
        return null;
      });
  }

  // Transport buttons call into InfLink when it exposes the action; if it does
  // not, the click is a no-op instead of an exception.
  // A track switch is the one moment the client blocks its renderer for 130-180 ms: it
  // rebuilds its own player view. AMLL animates a lyric-line change with springs, so a
  // switch that lands inside that block freezes after two or three frames and then
  // jumps - which reads as a stutter. The lyric column is faded out with a CSS opacity
  // transition instead: that runs on the compositor, so it keeps moving while the main
  // thread is busy, and the column fades back in once the new lines are in.
  let switchTimer = 0;

  function setSwitching(active) {
    if (!ui || !ui.ready) return;
    ui.setSwitching(active);
  }

  function beginSongSwitch() {
    setSwitching(true);
    clearTimeout(switchTimer);
    // Nothing arrived (repeat one, a failed command): bring the page back.
    switchTimer = setTimeout(() => setSwitching(false), 2500);
  }

  function endSongSwitch() {
    clearTimeout(switchTimer);
    // Let React paint the new lines before the column fades back in.
    switchTimer = setTimeout(() => setSwitching(false), 40);
  }

  function callInfLink(method, argument) {
    const api = window.InfLinkApi;
    if (!api || typeof api[method] !== 'function') {
      if (onDiagnostic) onDiagnostic({ event: 'inflink', step: 'missing', method });
      return;
    }
    try {
      api[method](argument);
    } catch (error) {
      if (onDiagnostic) {
        onDiagnostic({ event: 'inflink', step: 'failed', method, error: String(error && error.message) });
      }
    }
  }

  // InfLink does not always carry the artwork, but the client's playbar always
  // shows it - so the cover is borrowed from there when the song object is bare.
  function coverFromDom() {
    const images = document.querySelectorAll('img');
    let best = '';
    let bestArea = 0;
    for (const image of images) {
      const src = image.currentSrc || image.src || '';
      if (!src || src.indexOf('data:') === 0) continue;
      if (!/music\.126\.net|126\.net/.test(src)) continue;
      const rect = image.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) continue;
      // The playbar thumbnail is ~50 px; the biggest artwork on screen is the
      // one the client itself is showing, which is the one worth borrowing.
      const area = rect.width * rect.height;
      if (area > bestArea) {
        bestArea = area;
        best = src;
      }
    }
    return best;
  }

  /**
   * The album art is painted at ~254 CSS px, which is ~318 device pixels at the
   * client's 125% scaling. NetEase's image service returns whatever size the URL
   * asks for (`?param=WxH`), and both InfLink and the client's own <img> hand out
   * a thumbnail-sized one - which is why the cover looked soft next to AMLL
   * Player's. Ask for a big one and let the browser scale it down.
   */
  function crispCover(url) {
    if (!url) return url;
    if (url.indexOf('orpheus://') === 0 || url.indexOf('data:') === 0) return url;
    const cut = url.indexOf('?');
    const base = cut < 0 ? url : url.slice(0, cut);
    if (!/126\.net/.test(base)) return url;
    const params = new URLSearchParams(cut < 0 ? '' : url.slice(cut + 1));
    params.delete('thumbnail');
    params.set('param', '1024y1024');
    return base + '?' + params.toString();
  }

  let coverToken = 0;

  function preloadCover(url, done) {
    const image = new Image();
    image.decoding = 'async';
    image.onload = done;
    image.onerror = done;
    image.src = url;
    if (typeof image.decode === 'function') image.decode().then(done, function () {});
  }

  function setTrack(song) {
    if (!ui) return;
    if (song && !song.cover) {
      const cover = coverFromDom();
      if (cover) {
        song = { ...song, cover };
        if (onDiagnostic) onDiagnostic({ event: 'cover', step: 'from-dom', value: cover.slice(0, 60) });
      } else if (onDiagnostic) {
        onDiagnostic({ event: 'cover', step: 'missing', name: song.name });
      }
    }
    if (song && song.cover) {
      const crisp = crispCover(song.cover);
      if (crisp !== song.cover) {
        if (onDiagnostic) onDiagnostic({ event: 'cover', step: 'crisp', value: crisp.slice(0, 90) });
        // The artwork the client already shows is decoded, so the page gets the new
        // song at once; the 1024 px one is decoded off the critical path and swapped
        // in afterwards. Handing the big one over immediately was part of the stall
        // when skipping tracks.
        const token = (coverToken += 1);
        preloadCover(crisp, () => {
          if (token !== coverToken) return;
          if (onDiagnostic) onDiagnostic({ event: 'cover', step: 'swap' });
          ui.setSong({ ...song, cover: crisp });
        });
      }
    }
    ui.setSong(song);
    if (playlist) playlist.setCurrent(song && song.id);
    if (!song && host) host.setAttribute('data-empty', 'true');
    else if (host) host.removeAttribute('data-empty');
  }

  function loadLyrics(song) {
    if (!song || !song.id) {
      activeSongId = '';
      loadedSongId = '';
      loadedLines = [];
      setTrack(null);
      if (statusNode) statusNode.textContent = '';
      if (ui) ui.setLines([]);
      return;
    }
    activeSongId = song.id;
    const token = ++loadToken;
    setTrack(song);
    // The previous track's lines must not stay on screen under the new track's name
    // while the request is in flight. On an open page they are faded out first and
    // cleared once they are invisible, so the switch reads as one continuous fade
    // instead of a freeze followed by a blank.
    loadedLines = [];
    if (ui) {
      if (root && root.classList.contains(SHOWN_CLASS)) {
        beginSongSwitch();
        setTimeout(() => {
          if (token === loadToken && ui) ui.setLines([]);
        }, 160);
      } else {
        ui.setLines([]);
      }
    }
    if (statusNode) statusNode.textContent = '';
    const attempts = [];

    ensureUi()
      .then(() => fetchLyrics(song.id, (label, outcome) => attempts.push(label + ': ' + outcome)))
      .then((result) => {
        if (token !== loadToken) return;
        loadedSongId = song.id;
        loadedLines = result.lines;
        if (ui) ui.setLines(result.lines);
        endSongSwitch();
        if (onDiagnostic) {
          onDiagnostic({
            song: song.id,
            name: song.name,
            lines: result.lines.length,
            source: result.source,
            translated: result.hasTranslation,
            attempts
          });
        }
      })
      .catch((error) => {
        if (token !== loadToken) return;
        if (statusNode) statusNode.textContent = '歌词获取失败';
        endSongSwitch();
        if (onDiagnostic) {
          onDiagnostic({ song: song.id, error: String((error && error.message) || error), attempts });
        }
      });
  }

  /**
   * Play/pause, from the page's button or the shortcut. The commanded value is
   * pushed to the page at once and held for a moment: InfLink keeps answering
   * with the state from before the command for one sample, and replaying that
   * made a pause read as pause -> play -> pause.
   */
  function commandPlayPause() {
    // The button's own animation already fired for this click; the simulated one
    // must never send a second command.
    if (suppressTransportClick) return;
    const next = !bridge.playing;
    transportCommandAt = performance.now();
    bridge.holdPlaying(next, 700);
    pushPlaybackState(true);
    callInfLink(next ? 'play' : 'pause');
    if (onDiagnostic) onDiagnostic({ event: 'play-pause', value: next });
  }

  /**
   * Let the AMLL play button play its own press animation.
   *
   * That animation only runs from the button's own click handler, so a toggle coming
   * from anywhere else (the media key, the client's shortcut) used to change the icon
   * with no animation at all. Clicking the button with the command suppressed reuses
   * the animation exactly as AMLL wrote it.
   */
  function pressAnimation() {
    const button = root ? root.querySelector('[class*="songMediaPlayButton"]') : null;
    if (!button) return;
    suppressTransportClick = true;
    try {
      button.click();
    } finally {
      suppressTransportClick = false;
    }
  }

  // ~60 Hz is what the lyric player and the progress bar actually need. Pushing a new
  // position on every frame re-rendered the player subtree on every frame: measured
  // ~5 ms of each frame while playing, which capped the page at about 55 fps.
  const POSITION_MIN_MS = 16;

  function pushPlaybackState(force) {
    if (!ui || !ui.ready) return;
    const position = Math.round(bridge.positionMs);
    const isPlaying = bridge.playing;
    // Only the changes that the page cannot infer from the position are written
    // every frame; the position itself moves by about a millisecond each time.
    if (isPlaying !== lastPlaying) {
      lastPlaying = isPlaying;
      // One line per transport change: a pause must show up exactly once, a
      // flickering value here means the page's icons will flicker too.
      if (onDiagnostic) {
        const debug = bridge.debug || {};
        onDiagnostic({
          event: 'playing',
          value: isPlaying,
          status: String(bridge.statusText || ''),
          position: Math.round(bridge.positionMs),
          streak: debug.streak,
          delta: debug.delta
        });
      }
      ui.setPlaying(isPlaying);
      // A toggle that did not come from this page still gets the button animation.
      if (performance.now() - transportCommandAt > 200) pressAnimation();
    }
    const due = force || lastPositionSent < 0 || Math.abs(position - lastPositionSent) >= POSITION_MIN_MS;
    if (position !== lastPositionSent && due) {
      lastPositionSent = position;
      pushes += 1;
      ui.setPosition(position);
    }
  }

  function syncTransport() {
    if (!ui || !ui.ready) return;
    const api = window.InfLinkApi;
    if (!api) return;
    try {
      const mode = typeof api.getPlayMode === 'function' ? api.getPlayMode() : null;
      if (mode) {
        ui.setPlayMode({
          shuffle: Boolean(mode.isShuffling),
          repeat: String(mode.repeatMode || '').toLowerCase()
        });
      }
      const volume = typeof api.getVolume === 'function' ? api.getVolume() : null;
      if (volume && typeof volume.volume === 'number') {
        ui.setVolume(volume.isMuted ? 0 : volume.volume);
      }
    } catch (error) {
      if (onDiagnostic) {
        onDiagnostic({ event: 'inflink', step: 'state-failed', error: String(error && error.message) });
      }
    }
  }

  function tick(now) {
    if (!root || !root.classList.contains(OPEN_CLASS)) return;
    lastFrameAt = now;

    const current = bridge.song;
    if (current && current.id !== activeSongId) {
      loadLyrics(current);
    } else if (!current && activeSongId) {
      loadLyrics(null);
    }

    // The page's springs run between updates, but they follow a target that only
    // moves when a new time arrives. Those updates are throttled to ~60 Hz in
    // pushPlaybackState: see POSITION_MIN_MS.
    lastPushAt = now;
    pushPlaybackState(false);
    // Play mode and volume come from native calls; polling them every frame is
    // wasted work and re-renders the whole control row.
    if (now - lastTransportAt > 500) {
      lastTransportAt = now;
      syncTransport();
    }
    // Temporary: how many frames does the page actually get, and how long does
    // our own work take inside one frame?
    frames += 1;
    if (!frameWindowStart) frameWindowStart = now;
    if (lastFrameStamp) {
      const gap = now - lastFrameStamp;
      if (gap > maxGap) maxGap = gap;
    }
    lastFrameStamp = now;
    if (now - frameWindowStart >= 3000) {
      const elapsed = now - frameWindowStart;
      if (onDiagnostic) {
        onDiagnostic({
          event: 'fps',
          fps: Math.round((frames * 1000) / elapsed),
          workMs: Math.round((tickWork * 10) / frames) / 10,
          maxGap: Math.round(maxGap),
          pushes,
          playing: bridge.playing
        });
      }
      frames = 0;
      tickWork = 0;
      maxGap = 0;
      pushes = 0;
      frameWindowStart = now;
    }
    tickWork += performance.now() - now;
    frame = requestAnimationFrame(tick);
  }

  /** Promote the page for the length of a slide, then let it settle back. */
  function scheduleSlideEnd() {
    if (!root) return;
    root.classList.add(SLIDING_CLASS);
    clearTimeout(slideTimer);
    slideTimer = setTimeout(() => root && root.classList.remove(SLIDING_CLASS), 700);
  }

  function open() {
    if (!root) build();
    clearTimeout(closeTimer);
    if (root.classList.contains(OPEN_CLASS)) return;

    root.classList.add(OPEN_CLASS);
    scheduleSlideEnd();
    // The fade needs one painted frame at the start value before the final
    // class lands, otherwise the browser skips the transition entirely.
    requestAnimationFrame(() => root.classList.add(SHOWN_CLASS));
    bridge.resample();
    // The page mounts ~110 ms from now, and until the artwork has decoded AMLL
    // paints a black square in its place - a flash right at the start of the
    // slide. Warming the cache here makes it ready by the time React renders.
    const cover = bridge.song && bridge.song.cover;
    if (cover) {
      const preload = new Image();
      preload.src = crispCover(cover);
    }
    lastFrameAt = 0;
    lastPositionSent = -1;
    lastPlaying = null;
    playing = bridge.playing;
    if (statusNode) statusNode.textContent = '歌词组件加载中…';
    if (onDiagnostic) {
      onDiagnostic({
        event: 'open',
        song: bridge.song ? bridge.song.id : null,
        name: bridge.song ? bridge.song.name : null,
        artist: bridge.song ? bridge.song.artists : null,
        positionMs: Math.round(bridge.positionMs),
        playing: bridge.playing,
        status: String(bridge.statusText || '')
      });
    }
    if (ui && ui.ready) {
      ui.set({ hideLyricViewAtom: false });
      ui.setPageOpen(true);
    }
    loadLyrics(bridge.song);
    cancelAnimationFrame(frame);

    frame = requestAnimationFrame(tick);
  }

  function closeOverlay() {
    if (!root) return;
    if (!root.classList.contains(OPEN_CLASS)) return;
    if (playlist && playlist.open) {
      playlist.setOpen(false, 'page-close');
      if (ui && ui.ready) ui.setPlaylistOpened(false);
    }
    root.classList.remove(SHOWN_CLASS);
    scheduleSlideEnd();
    if (ui && ui.ready) ui.setPageOpen(false);
    const node = root;
    closeTimer = setTimeout(() => {
      node.classList.remove(OPEN_CLASS);
      // The page stays mounted but idle: our frame loop is stopped and the
      // background drops to CLOSED_FPS. Rebuilding it on every open cost a
      // second of flat background and a shader compile, which is the stutter at
      // the start of the slide.
      if (ui && ui.ready) ui.setPageOpen(false);
    }, Math.round(520 * animScale));
    cancelAnimationFrame(frame);
    frame = 0;
    lastFrameAt = 0;
    if (onDiagnostic) onDiagnostic({ event: 'close' });
    if (typeof options.onClosed === 'function') options.onClosed();
  }

  function toggle() {
    if (root && root.classList.contains(OPEN_CLASS) && root.classList.contains(SHOWN_CLASS)) closeOverlay();
    else open();
  }

  return {
    open,
    close: closeOverlay,
    toggle,
    /** Same path the page's play/pause button takes (also on Ctrl+Alt+P). */
    commandPlayPause,
    ensurePlayer: ensureUi,
    /** Duration multiplier for the overlay's own open/close transition. */
    setAnimScale(value) {
      const scale = Number(value);
      animScale = scale > 0 ? scale : 1;
    },
    applySettings(values) {
      pendingSettings = values;
      if (ui && ui.ready) ui.applySettings(values);
    },
    isOpen() {
      return Boolean(root && root.classList.contains(OPEN_CLASS));
    },
    /** Position/state push for the first frame after a settings change. */
    refresh() {
      lastPositionSent = -1;
      lastPlaying = null;
      pushPlaybackState(true);
    },
    get lines() {
      return loadedLines;
    }
  };
}
