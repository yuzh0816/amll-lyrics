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
  function mount(host, bundle) {
    if (mounted) return true;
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
    // The library hands the click back as a LyricLineMouseEvent carrying the
    // clicked line's time, which is all a seek needs.
    api.on('onLyricLineClickAtom', (event) => {
      if (event && typeof event.time === 'number' && onSeek) onSeek(event.time);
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
      // AMLL's layout blends with `mix-blend-mode: plus-lighter`, so a bright
      // background washes the artwork and the lyrics out. The library's css-bg
      // renderer takes this property instead, and it has to be dark.
      lyricBackgroundRendererAtom: { renderer: 'css-bg' }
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
    applySettings,
    setSong,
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
    get ready() {
      return mounted;
    }
  };
}
