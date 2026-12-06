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

const CSS_ID = 'amll-player-style';

export function createUiBridge(options) {
  const { onDiagnostic, onPlay, onNext, onPrevious, onSeek } = options || {};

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
    api.on('onPlayOrResumeAtom', () => onPlay && onPlay());
    api.on('onRequestNextSongAtom', () => onNext && onNext());
    api.on('onRequestPrevSongAtom', () => onPrevious && onPrevious());
    api.on('onSeekPositionAtom', (position) => onSeek && onSeek(position));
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
      // This window is short enough that AMLL's auto layout collapses the cover
      // slot; the normal layout keeps the artwork next to the track info.
      verticalCoverLayoutAtom: 'force-normal',
      // "mesh" paints the cover at full brightness, which leaves white lyrics on a
      // pale background. AMLL's css-bg mode takes the gradient below instead.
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
    get ready() {
      return mounted;
    }
  };
}
