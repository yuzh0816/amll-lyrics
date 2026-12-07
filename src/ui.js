// Plugin-side facade over AMLL Player's lyric page.
//
// The page is the library's own `PrebuiltLyricPlayer` (see src/amll-ui.js); this
// module only feeds it. Everything visible - cover, track info, transport,
// progress bar, lyric player, bottom line - belongs to the library, so the plugin
// never draws it and never has to track AMLL's layout.

// AMLL Player's size presets, mapped from the plugin's setting values.
const SIZE_PRESET = {
  small: 'small',
  medium: 'medium',
  large: 'large',
  huge: 'huge'
};

// InfLink reports the repeat mode the way the client names it; the page uses its
// own enum.
const REPEAT_MODE = { none: 'off', one: 'one', all: 'all' };

const CSS_ID = 'amll-player-style';

// The background renderers are full-screen fragment shaders: their frame rate and
// resolution are settings (AMLL's lyricBackgroundFPS / lyricBackgroundRenderScale).
// While the page is hidden they drop to CLOSED_FPS so a closed page costs nothing.
const CLOSED_FPS = 5;
let backgroundFps = 60;
let backgroundScale = 1;

/** The line's timestamp: the event hands over rendered lines, not raw data. */
function lineStartTime(line, bgLine, fallback) {
  for (const node of [line, bgLine]) {
    if (!node) continue;
    let data = node;
    if (typeof node.getLine === 'function') {
      try {
        data = node.getLine();
      } catch (error) {
        data = null;
      }
    }
    if (data && typeof data.startTime === 'number') return data.startTime;
  }
  return typeof fallback === 'number' ? fallback : undefined;
}

export function createUiBridge(options) {
  const {
    onDiagnostic,
    onClose,
    onOpenSettings,
    onPlayOrPause,
    onNext,
    onPrevious,
    onSeek,
    onToggleShuffle,
    onCycleRepeat,
    onVolume
  } = options || {};

  let api = null;
  let mounted = false;
  let cssInjected = false;

  function report(payload) {
    if (typeof onDiagnostic === 'function') onDiagnostic(payload);
  }

  function injectCss(sheets) {
    if (cssInjected || !sheets || !sheets.length) return;
    cssInjected = true;
    const style = document.createElement('style');
    style.id = CSS_ID;
    style.textContent = sheets.join('\n');
    (document.head || document.documentElement).appendChild(style);
  }

  /** Adopt the evaluated library bundle and mount the page into `host`. */
  // The element AMLL mounts into. It is also where the song-switch class goes.
  let stage = null;

  function mount(host, bundle) {
    if (mounted) return true;
    stage = host;
    if (!bundle || typeof bundle.mount !== 'function') return false;
    api = bundle;
    injectCss(api.css);
    api.mount(host);
    // The page reads its playback position from a derived atom that is pinned to
    // 0 while the lyric page is considered closed.
    api.set({ isLyricPageOpenedAtom: true, hideLyricViewAtom: false });
    // Every control on this page is the library's own; the plugin only answers
    // the callbacks. The bar above the cover is the control thumb, which is what
    // closes the lyric page in AMLL Player.
    api.on('onClickControlThumbAtom', () => onClose && onClose());
    api.on('onRequestOpenMenuAtom', () => onOpenSettings && onOpenSettings());
    api.on('onPlayOrResumeAtom', () => onPlayOrPause && onPlayOrPause());
    api.on('onRequestNextSongAtom', () => onNext && onNext());
    api.on('onRequestPrevSongAtom', () => onPrevious && onPrevious());
    api.on('onSeekPositionAtom', (position) => onSeek && onSeek(position));
    // The library hands the click back as a LyricLineMouseEvent. Its `line` is the
    // rendered lyric line, which carries the parsed line data behind `getLine()`;
    // that data is where the timestamp lives.
    api.on('onLyricLineClickAtom', (event) => {
      const time = lineStartTime(event && event.line, event && event.bgLine, event && event.time);
      report({ event: 'lyric-click', index: event && event.lineIndex, time });
      if (typeof time === 'number' && onSeek) onSeek(time);
    });
    api.on('onToggleShuffleAtom', () => onToggleShuffle && onToggleShuffle());
    api.on('onCycleRepeatModeAtom', () => onCycleRepeat && onCycleRepeat());
    api.on('onChangeVolumeAtom', (volume) => onVolume && onVolume(volume));
    mounted = true;
    report({ event: 'ui-mounted' });
    return true;
  }

  function set(updates) {
    if (!api) return;
    api.set(updates);
  }

  /** Apply the plugin's settings to the library's own options. */
  function applySettings(values) {
    if (!api) return;
    backgroundFps = Number(values.bgFps) || 60;
    backgroundScale = Number(values.bgScale) || 1;
    const next = {
      lyricSizePresetAtom: SIZE_PRESET[values.size] || SIZE_PRESET.medium,
      enableLyricLineBlurEffectAtom: values.blur !== 'off',
      enableLyricLineScaleEffectAtom: values.scale !== 'off',
      enableLyricLineSpringAnimationAtom: values.spring !== 'off',
      enableLyricTranslationLineAtom: values.translation !== 'off',
      enableLyricRomanLineAtom: values.roman !== 'off',
      lyricWordFadeWidthAtom: Number(values.wordFade) || 0,
      showMusicNameAtom: values.showName !== 'off',
      showMusicArtistsAtom: values.showArtist !== 'off',
      showMusicAlbumAtom: values.showAlbum === 'on',
      showVolumeControlAtom: values.showVolume !== 'off',
      showBottomControlAtom: values.showControls !== 'off',
      lyricFontWeightAtom: Number(values.weight) || 600,
      lyricLetterSpacingAtom: Number(values.spacing) || 0,
      // Same four atoms AMLL Player's background page drives, same defaults.
      lyricBackgroundRendererAtom: { renderer: values.background || 'mesh' },
      lyricBackgroundFPSAtom: backgroundFps,
      lyricBackgroundRenderScaleAtom: backgroundScale,
      lyricBackgroundStaticModeAtom: values.bgStatic === 'on'
    };
    set(next);
  }

  function setSong(song) {
    if (!song) {
      set({
        musicIdAtom: '',
        musicNameAtom: '没有正在播放的歌曲',
        musicArtistsAtom: [{ name: '', id: '' }],
        musicAlbumNameAtom: '',
        musicCoverAtom: '',
        musicDurationAtom: 0,
        musicLyricLinesAtom: [],
        cssBackgroundPropertyAtom: '#111111'
      });
      return;
    }
    const cover = song.cover ? song.cover.replace(/^http:/, 'https:') : '';
    set({
      musicIdAtom: String(song.id || ''),
      musicNameAtom: song.name || '',
      musicArtistsAtom: [{ name: song.artists || '', id: 'unknown' }],
      musicAlbumNameAtom: song.album || '',
      musicCoverAtom: cover,
      musicDurationAtom: song.durationMs || 0,
      cssBackgroundPropertyAtom: cover
        ? "linear-gradient(rgba(0, 0, 0, .84), rgba(0, 0, 0, .92)), url('" + cover + "') center / cover no-repeat"
        : '#111111'
    });
  }

  return {
    mount,
    set,
    /**
     * AMLL keeps animating while it is merely hidden, and a hidden lyric page
     * must not cost a core. Tearing the tree down on close puts the client back
     * to its idle cost; the page is mounted again (28 ms to read the bundle is
     * cached, ~60 ms to mount) behind the 300 ms slide-in.
     */
    unmount() {
      if (!api || typeof api.dispose !== 'function') return;
      api.dispose();
      api = null;
      mounted = false;
    },
    applySettings,
    setSong,
    /**
     * The page is only "opened" while the overlay is on screen. AMLL pauses its
     * background renderer in that state (`staticMode`), and the frame rate drops
     * to a crawl: a hidden page must not keep drawing a full-screen shader.
     */
    setPageOpen(open) {
      set({
        isLyricPageOpenedAtom: Boolean(open),
        lyricBackgroundFPSAtom: open ? backgroundFps : CLOSED_FPS
      });
    },
    /**
     * AMLL Player fades its lyric column; the plugin uses the same column as the
     * transition target when the track changes, so the switch keeps animating on
     * the compositor while the client blocks its main thread to swap players.
     */
    setSwitching(active) {
      if (!stage) return;
      stage.classList.toggle('amll-switching', Boolean(active));
      // The lyric column is AMLL's own (hashed) class; logging what was found keeps the
      // selector honest if the vendored bundle ever changes.
      const column = stage.querySelector('[class*="_lyric"]');
      if (!column) {
        report({ event: 'switch', step: 'missing' });
        return;
      }
      report({ event: 'switch', step: active ? 'begin' : 'end', column: String(column.className).slice(0, 40) });
    },
    setLines(lines) {
      set({ musicLyricLinesAtom: lines || [] });
    },
    setPosition(positionMs) {
      set({ musicPlayingPositionAtom: positionMs });
    },
    setPlaying(playing) {
      set({ musicPlayingAtom: Boolean(playing) });
    },
    // The transport state the client owns, mirrored onto the page's icons.
    setPlayMode(mode) {
      set({
        isShuffleActiveAtom: Boolean(mode && mode.shuffle),
        repeatModeAtom: REPEAT_MODE[mode && mode.repeat] || 'off'
      });
    },
    setVolume(volume) {
      const level = Number(volume);
      if (!isNaN(level)) set({ musicVolumeAtom: Math.min(1, Math.max(0, level)) });
    },
    /** The page's queue button toggled; wire it to the panel. */
    onPlaylistChange(handler) {
      if (api && typeof api.onPlaylistChange === 'function') api.onPlaylistChange(handler);
    },
    setPlaylistOpened(value) {
      if (api && typeof api.setPlaylistOpened === 'function') api.setPlaylistOpened(value);
    },
    get ready() {
      return mounted;
    }
  };
}
