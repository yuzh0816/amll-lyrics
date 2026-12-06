// The lyric view: an AMLL lyric player filling the content area, with the
// client's own playbar left untouched at the bottom.
//
// Two deliberate choices:
//   * the layer stops 72px above the bottom - the height of the client's playbar -
//     so the native transport stays visible and usable and the view needs no
//     transport controls of its own;
//   * the AMLL bundle is evaluated on demand (see amll-loader.js) and the view is
//     usable before it arrives - the header and the "loading" state belong to the
//     plugin, so a slow or failed bundle never blanks the window.

import { loadAmll } from './amll-loader.js';
import { fetchLyrics } from './lyrics.js';

const OPEN_CLASS = 'amll-open';

export function createOverlay(options) {
  const { bridge, onDiagnostic } = options;

  let root = null;
  let playerHost = null;
  let backdrop = null;
  let coverImage = null;
  let titleNode = null;
  let artistNode = null;
  let statusNode = null;
  let lyricPlayer = null;
  let coreStylesInjected = false;
  let frame = 0;
  let lastFrameAt = 0;
  let playing = false;
  let loadedSongId = '';
  // The id currently loading, or the one that already failed: without this the
  // frame loop restarts the request every frame and no result is ever shown.
  let activeSongId = '';
  let loadToken = 0;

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

    backdrop = el('img', 'amll-backdrop', root);
    backdrop.alt = '';
    el('div', 'amll-scrim', root);

    const header = el('div', 'amll-header', root);
    coverImage = el('img', 'amll-cover', header);
    coverImage.alt = '';
    const meta = el('div', 'amll-meta', header);
    titleNode = el('div', 'amll-title', meta);
    artistNode = el('div', 'amll-artist', meta);
    statusNode = el('div', 'amll-status', meta);

    const close = el('button', 'amll-close', header);
    close.type = 'button';
    close.title = '关闭（Esc）';
    close.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">' +
      '<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round"/></svg>';
    close.addEventListener('click', () => closeOverlay());

    playerHost = el('div', 'amll-player', root);
    document.body.appendChild(root);
    statusNode.textContent = '歌词组件加载中…';
  }

  function injectCoreStyles(css) {
    if (coreStylesInjected || !css) return;
    coreStylesInjected = true;
    const style = document.createElement('style');
    style.id = 'amll-core-style';
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  }

  /** Mount the AMLL player once; the view stays usable if this fails. */
  function ensurePlayer() {
    if (lyricPlayer) return Promise.resolve(lyricPlayer);
    if (!root) build();
    return loadAmll()
      .then((core) => {
        if (lyricPlayer) return lyricPlayer;
        injectCoreStyles(core.css);
        const player = new core.LyricPlayer();
        player.setEnableBlur(true);
        player.setAlignPosition(0.5);
        if (typeof player.setAlignAnchor === 'function') player.setAlignAnchor('center');
        player.setWordFadeWidth(0.5);
        playerHost.appendChild(player.getElement());
        lyricPlayer = player;
        if (onDiagnostic) onDiagnostic({ event: 'player-mounted' });
        return player;
      })
      .catch((error) => {
        statusNode.textContent = '歌词组件加载失败';
        if (onDiagnostic) {
          onDiagnostic({ event: 'bundle-failed', error: String((error && error.message) || error) });
        }
        return null;
      });
  }

  function setTrack(song) {
    if (!song) {
      titleNode.textContent = '没有正在播放的歌曲';
      artistNode.textContent = '播放一首歌，歌词会出现在这里';
      coverImage.style.visibility = 'hidden';
      backdrop.style.visibility = 'hidden';
      if (lyricPlayer) lyricPlayer.setLyricLines([]);
      loadedSongId = '';
      return;
    }
    titleNode.textContent = song.name;
    artistNode.textContent = song.artists || song.album || '';
    const cover = song.cover ? song.cover.replace(/^http:/, 'https:') : '';
    coverImage.style.visibility = cover ? 'visible' : 'hidden';
    backdrop.style.visibility = cover ? 'visible' : 'hidden';
    if (cover) {
      if (coverImage.getAttribute('src') !== cover) coverImage.src = cover;
      if (backdrop.getAttribute('src') !== cover) backdrop.src = cover;
    }
  }

  function loadLyrics(song) {
    if (!song || !song.id) {
      activeSongId = '';
      loadedSongId = '';
      setTrack(null);
      statusNode.textContent = '';
      if (lyricPlayer) lyricPlayer.setLyricLines([]);
      return;
    }
    activeSongId = song.id;
    const token = ++loadToken;
    setTrack(song);
    statusNode.textContent = '歌词加载中…';
    const attempts = [];

    ensurePlayer()
      .then(() => fetchLyrics(song.id, (label, outcome) => attempts.push(label + ': ' + outcome)))
      .then((result) => {
        if (token !== loadToken) return;
        loadedSongId = song.id;
        if (lyricPlayer) lyricPlayer.setLyricLines(result.lines, Math.round(bridge.positionMs));
        statusNode.textContent = result.lines.length
          ? (result.source === 'yrc' ? '逐词歌词' : '滚动歌词') + (result.hasTranslation ? ' · 含翻译' : '')
          : '这首歌没有歌词';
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
        statusNode.textContent = '歌词获取失败';
        if (onDiagnostic) {
          onDiagnostic({ song: song.id, error: String((error && error.message) || error), attempts });
        }
      });
  }

  function tick(now) {
    if (!root || !root.classList.contains(OPEN_CLASS)) return;
    const delta = lastFrameAt ? now - lastFrameAt : 0;
    lastFrameAt = now;

    const current = bridge.song;
    if (current && current.id !== activeSongId) {
      loadLyrics(current);
    } else if (!current && activeSongId) {
      loadLyrics(null);
    }

    if (lyricPlayer) {
      if (bridge.playing !== playing) {
        playing = bridge.playing;
        if (playing) lyricPlayer.resume();
        else lyricPlayer.pause();
      }
      lyricPlayer.setCurrentTime(Math.round(bridge.positionMs));
      lyricPlayer.update(delta);
    }
    frame = requestAnimationFrame(tick);
  }

  function open() {
    if (!root) build();
    if (root.classList.contains(OPEN_CLASS)) return;

    root.classList.add(OPEN_CLASS);
    bridge.resample();
    lastFrameAt = 0;
    playing = bridge.playing;
    if (onDiagnostic) {
      // What the bridge believes at open time: the quickest way to tell a broken
      // playback source from a broken lyric fetch.
      onDiagnostic({
        event: 'open',
        song: bridge.song ? bridge.song.id : null,
        name: bridge.song ? bridge.song.name : null,
        artist: bridge.song ? bridge.song.artists : null,
        positionMs: Math.round(bridge.positionMs),
        playing: bridge.playing
      });
    }
    loadLyrics(bridge.song);
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(tick);
  }

  function closeOverlay() {
    if (!root) return;
    root.classList.remove(OPEN_CLASS);
    cancelAnimationFrame(frame);
    frame = 0;
    lastFrameAt = 0;
    if (onDiagnostic) onDiagnostic({ event: 'close' });
    if (typeof options.onClosed === 'function') options.onClosed();
  }

  function toggle() {
    if (root && root.classList.contains(OPEN_CLASS)) closeOverlay();
    else open();
  }

  return {
    open,
    close: closeOverlay,
    toggle,
    ensurePlayer,
    isOpen() {
      return Boolean(root && root.classList.contains(OPEN_CLASS));
    }
  };
}
