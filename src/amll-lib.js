// The AMLL core bundle, loaded at runtime rather than at injection time.
//
// Bundling this into startup_script.js takes the client down: the module graph
// (Pixi included) is evaluated while the document is still being created and the
// renderer dies there. Read as text and evaluated once the page is idle, the same
// code is fine - see tools/install.ps1, which ships this file next to the plugin.
import { LyricPlayer } from '@applemusic-like-lyrics/core';
import coreCss from '@applemusic-like-lyrics/core/style.css';

window.__AMLL = {
  LyricPlayer: LyricPlayer,
  css: coreCss
};
