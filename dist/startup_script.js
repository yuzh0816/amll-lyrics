(() => {
  // node_modules/@applemusic-like-lyrics/core/dist/style.css
  var style_default = ".amll-lyric-player {\n  width: 100%;\n  max-width: 100%;\n  height: 100%;\n  color: var(--amll-lp-color, white);\n  contain: strict;\n  mix-blend-mode: plus-lighter;\n  font-size: var(--amll-lp-font-size, max(max(5vh, 2.5vw), 12px));\n  overflow: hidden;\n\n  @media screen and (width <= 768px) {\n    font-size: var(--amll-lp-font-size, max(8vw, 12px));\n  }\n\n  &.dom {\n    --amll-lp-line-width-aspect: .8;\n    --amll-lp-line-padding-x: 1em;\n    --amll-lp-bg-line-scale: .7;\n    user-select: none;\n    box-sizing: content-box;\n    z-index: 1;\n    line-height: 1.2;\n  }\n}\n\n@media screen and (width <= 768px) {\n  .amll-lyric-player {\n    --amll-lp-line-width-aspect: 1;\n    --amll-lp-line-padding-x: 0;\n  }\n}\n.FmKaba_lyricLineWrapper {\n  box-sizing: border-box;\n  width: 100%;\n  padding: .4em var(--lyric-line-padding-x);\n  will-change: transform;\n  border-radius: .25em;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: .3em;\n  transition: opacity .4s, filter .4s, background-color .25s;\n  display: flex;\n  position: absolute;\n  top: 0;\n  left: 0;\n\n  &:not(.FmKaba_bottomLineWrapper):hover {\n    background-color: var(--amll-lp-hover-bg-color, #fff1);\n  }\n\n  &:not(.FmKaba_bottomLineWrapper):active {\n    background-color: var(--amll-lp-hover-bg-color, #ffffff05);\n  }\n}\n\n.FmKaba_lyricLine {\n  box-sizing: border-box;\n  width: var(--amll-lp-width, 100%);\n  min-width: var(--amll-lp-width, 100%);\n  max-width: var(--amll-lp-width, 100%);\n  contain: layout style paint;\n  content-visibility: auto;\n  contain-intrinsic-size: auto 40px;\n  backface-visibility: hidden;\n  transform-origin: 0;\n  --bright-mask-alpha: .2;\n  --dark-mask-alpha: .2;\n  height: fit-content;\n  margin: -.2em;\n  padding: .2em;\n  transition: box-shadow .25s;\n  position: relative;\n\n  &.FmKaba_gradientMask {\n    --bright-mask-alpha: 1;\n    --dark-mask-alpha: .4;\n  }\n}\n\n.FmKaba_lyricDuetLine {\n  text-align: right;\n  transform-origin: 100%;\n}\n\n.FmKaba_lyricMainLine {\n  contain: layout style;\n  margin: -1em;\n  padding: 1em;\n  transition: opacity .3s .1s;\n\n  & span {\n    text-align: start;\n    vertical-align: bottom;\n    display: inline-block;\n  }\n\n  & .FmKaba_romanWord {\n    padding-inline-end: .3em;\n    font-size: .5em;\n    line-height: 1em;\n    display: flex;\n  }\n\n  & .FmKaba_rubyWord {\n    justify-content: center;\n    min-height: 1em;\n    font-size: .5em;\n    line-height: 1em;\n    display: flex;\n  }\n\n  & .FmKaba_wordWithRuby {\n    vertical-align: bottom;\n    flex-direction: column;\n    align-items: center;\n    display: inline-flex;\n  }\n\n  & .FmKaba_wordBody {\n    flex-direction: column;\n    display: flex;\n  }\n\n  & .FmKaba_rubyBaseWord {\n    white-space: nowrap;\n    flex-wrap: nowrap;\n    justify-content: center;\n    display: inline-flex;\n  }\n\n  & > span, & span.FmKaba_emphasizeWrapper {\n    white-space: pre-wrap;\n    vertical-align: bottom;\n    contain: layout style;\n    margin: -1em;\n    padding: 1em;\n    display: inline-block;\n\n    & > span {\n      margin: -1em;\n      padding: 1em;\n    }\n\n    &.FmKaba_emphasize, & span.FmKaba_emphasize {\n      backface-visibility: hidden;\n\n      & > span {\n        backface-visibility: hidden;\n        margin: -1em;\n        padding: 1em;\n      }\n    }\n  }\n}\n\n.FmKaba_lyricBgLine {\n  opacity: .4;\n  font-size: max(calc(1em * var(--amll-lp-bg-line-scale, .7)), 10px);\n  transition: background-color .25s, box-shadow .25s;\n\n  & .FmKaba_lyricMainLine {\n    padding: 1.2em 1em;\n  }\n\n  &.FmKaba_active {\n    opacity: .4;\n  }\n}\n\n.FmKaba_lyricMainLineBright, .FmKaba_lyricMainLineDim {\n  mix-blend-mode: plus-lighter;\n  transition: opacity .45s ease-out;\n}\n\n.FmKaba_lyricMainLineBright {\n  --bright-mask-alpha: 1;\n  --dark-mask-alpha: .4;\n  opacity: 0;\n}\n\n.FmKaba_lyricMainLineDim {\n  opacity: .2;\n  pointer-events: none;\n  user-select: none;\n  margin: 0;\n  position: absolute;\n}\n\n.FmKaba_lyricLine.FmKaba_gradientMask {\n  & > .FmKaba_lyricMainLineBright {\n    opacity: 1;\n    transition-duration: .3s;\n  }\n\n  & > .FmKaba_lyricMainLineDim {\n    opacity: 0;\n    transition-duration: .3s;\n  }\n}\n\n.FmKaba_lyricSubLine {\n  opacity: .3;\n  font-size: max(.5em, 10px);\n  line-height: 1.5em;\n  transition: opacity .2s .25s;\n\n  @supports (mix-blend-mode: plus-lighter) {\n    opacity: .3;\n  }\n}\n\n.FmKaba_bottomLine {\n  font-size: var(--amll-lp-bottom-line-font-size, max(.7em, 10px));\n  cursor: default;\n  opacity: .2;\n  padding-top: 0;\n  padding-bottom: 0;\n  line-height: 1.8em;\n  transition: opacity .4s;\n\n  &.FmKaba_gradientMask {\n    opacity: .85;\n  }\n\n  &:empty {\n    height: 0;\n    margin: 0;\n    padding: 0;\n    display: none;\n  }\n}\n\n.FmKaba_bgWrapper {\n  top: 100%;\n  left: var(--lyric-line-padding-x);\n  z-index: -1;\n  align-items: inherit;\n  width: calc(100% - var(--lyric-line-padding-x) * 2);\n  visibility: visible;\n  pointer-events: auto;\n  opacity: 0;\n  transform-origin: 0 0;\n  flex-direction: column;\n  transition: opacity .3s;\n  display: flex;\n  position: absolute;\n}\n\n.FmKaba_bgWrapperTop {\n  transform-origin: 0 100%;\n  width: 100%;\n  position: relative;\n  top: auto;\n  bottom: auto;\n  left: 0;\n}\n\n.FmKaba_bgWrapperActive {\n  opacity: 1;\n  width: 100%;\n  position: relative;\n  top: auto;\n  bottom: auto;\n  left: 0;\n}\n\n.FmKaba_bgWrapperHidden {\n  visibility: hidden;\n  pointer-events: none;\n}\n\n.FmKaba_interludeDots {\n  width: fit-content;\n  height: clamp(.5em, 1vh, 3em);\n  padding: .4em var(--lyric-line-padding-x);\n  transform-origin: center;\n  align-items: center;\n  gap: .18em;\n  display: flex;\n  position: absolute;\n  left: 0;\n\n  & > * {\n    background-color: var(--amll-lp-color, white);\n    aspect-ratio: 1;\n    border-radius: 50%;\n    width: .3em;\n    height: .3em;\n    display: inline-block;\n  }\n}\n\n.FmKaba_disableSpring > *, .FmKaba_disableSpring .FmKaba_lyricLine {\n  transition: filter .25s, transform .5s, background-color .25s, box-shadow .25s;\n}\n\n.FmKaba_tmpDisableTransition {\n  transition: none !important;\n}\n\n.amll-lyric-player {\n  --lyric-line-padding-x: 1em;\n  touch-action: pan-x;\n\n  @media screen and (width <= 500px) {\n    --lyric-line-padding-x: 20px;\n  }\n\n  &:hover .FmKaba_lyricLine, &:hover .FmKaba_lyricLineWrapper {\n    filter: unset !important;\n  }\n\n  &:not(.FmKaba_playing) .FmKaba_bgWrapper {\n    opacity: 1;\n    width: 100%;\n    position: relative;\n    top: auto;\n    bottom: auto;\n    left: 0;\n  }\n\n  &.FmKaba_hasDuetLine {\n    & .FmKaba_lyricLine:not(.FmKaba_lyricDuetLine) {\n      padding-right: 15%;\n    }\n\n    & .FmKaba_lyricDuetLine {\n      padding-left: 15%;\n    }\n\n    & .FmKaba_isDuetWrapper {\n      align-items: flex-end;\n\n      & .FmKaba_bgWrapper {\n        transform-origin: 100% 0;\n      }\n\n      & .FmKaba_bgWrapperTop {\n        transform-origin: 100% 100%;\n      }\n    }\n  }\n}\n";

  // src/style.css
  var style_default2 = `/* The lyric view. White-on-dark, blurred cover behind it, and the client's own
   playbar left visible underneath (the layer stops 72px above the bottom).
   Layout follows AMLL Player's vertical lyric layout: a small cover and the
   track info float over the top-left of the lyrics, and the lyric block keeps
   3em gutters with a fade at the very top. */

.amll-root {
  /* Copied 1:1 from AMLL Player, packages/player/src/components/AMLLWrapper/
     index.module.css .lyricPage: the page rises from the bottom over half a
     second, rounds its top corners while it moves, and sits on a #222 base.
     "isolation: isolate" is not cosmetic: AMLL blends its controls with
     mix-blend-mode: plus-lighter, and without a stacking context those blends
     mix with the client's light UI behind the page and turn everything white. */
  position: fixed;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  z-index: 2147483000;
  overflow: hidden;
  isolation: isolate;
  transform-style: flat;
  background-color: #222;
  color: #fff;
  pointer-events: none;
  display: none;
  transform: translateY(100%);
  border-radius: 1em 1em 0 0;
  transition: border-radius calc(.25s * var(--amll-anim, 1)) ease,
    transform calc(.5s * var(--amll-anim, 1)) cubic-bezier(.25, 1, .5, 1);
  font-family: inherit;
  user-select: none;
}
.amll-root.amll-open {
  display: block;
}

/* The slide is the plugin's most visible animation and the page underneath is a
   full-window component tree with blurred text in it: without its own layer the
   browser re-rasterises that tree on every frame of the slide (measured 70 ms
   frames). Promoting it for the duration turns the slide into a layer move. */
.amll-root.amll-sliding {
  will-change: transform;
  backface-visibility: hidden;
}

.amll-root.amll-open.amll-shown {
  /* The page itself never takes the pointer: only .amll-ui does, and that layer
     starts below the drag band. */
  pointer-events: none;
  transform: none;
  border-radius: 0;
  transition: border-radius calc(.25s * var(--amll-anim, 1)) calc(.25s * var(--amll-anim, 1)) ease,
    transform calc(.5s * var(--amll-anim, 1)) cubic-bezier(.25, 1, .5, 1);
}

.amll-root.amll-open.amll-shown .amll-ui {
  pointer-events: none;
}

/* The page's background is a canvas (._8f42YG_background > canvas,
   pointer-events: none) that fills the whole page, so the page paints right up to
   y=0 and the band shows the same blurred artwork as the rest of the page rather
   than a flat slab of colour.
   The window drag is asked for with the browser's own app-region handling over
   the band: the client moves its window that way and this CEF build ignores
   synthetic mouse events on the title bar, so it is the only route here. */
.amll-ui .UjzbJG_autoLyricLayout {
  pointer-events: none;
}

.amll-ui .-DaA0W_horizontalLayout {
  pointer-events: auto;
}

.amll-band-region {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: var(--amll-band, 40px);
  z-index: 4;
  background: transparent;
  -webkit-app-region: drag;
}

/* The page is AMLL Player's own component tree; this layer only frames it. */
.amll-ui {
  position: absolute;
  inset: 0;
  overflow: hidden;
  /* AMLL Player puts 12px on :root (packages/player/src/styles.css) and every
     control in the component tree is sized in em from there. */
  font-size: 12px;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", system-ui,
    "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
  color: #fff;
}

/* AMLL Player scales its control column down on short windows: at 752 CSS px of
   height its \`max-height: 768px\` rules land all at once, which drops the layout
   to .8em, the toggle buttons to 3em, the skip icons to scale(1.5) and the play
   icon to scale(.8) - about 40% smaller than the player shows when it has room.
   The plugin window is 1206x752, so all of those fired at once.
   Here the column keeps the player's proportions: the same play-to-skip ratio
   (0.8:1.5) and the same 4em toggle buttons, just one step larger than the
   compact preset so they read at this window size. The extra \`.amll-ui\` class
   makes these win whatever order the two stylesheets end up in. */
.amll-ui .-DaA0W_horizontalLayout {
  font-size: 1em;
}

.amll-ui ._6-mjea_toggleIconButton,
.amll-ui ._6-mjea_toggleIconButton svg {
  width: 4em;
  height: 4em;
}

/* 1.5 x 1.25 and 0.8 x 1.25: the compact preset scaled up as a whole, so the
   play icon never overpowers the skip buttons. */
.amll-ui .UjzbJG_songMediaButton > svg {
  transform: scale(1.88);
}

.amll-ui .UjzbJG_songMediaPlayButton > svg {
  transform: scale(1);
}

.amll-status {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 18px;
  z-index: 4;
  font-size: 11.5px;
  line-height: 16px;
  color: rgba(255, 255, 255, .42);
  text-align: center;
  pointer-events: none;
}
.amll-root.amll-open .amll-status:empty {
  display: none;
}

/* ------------------------------------------------------------------------- *
 * Settings page
 *
 * Styled after the client's own settings (white page, hairlines, #ec4141) but
 * laid out like AMLL Player's: a section list on the left, rows with the label
 * and its description on the left and the control on the right.
 * ------------------------------------------------------------------------- */

.amll-settings {
  -webkit-app-region: no-drag;
  position: fixed;
  inset: 0;
  z-index: 2147483002;
  background: #fff;
  display: none;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity calc(.18s * var(--amll-anim, 1)) ease, transform calc(.22s * var(--amll-anim, 1)) cubic-bezier(.22, .61, .36, 1);
  color: #222;
  font-family: "PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", "Segoe UI",
    system-ui, sans-serif;
  font-size: 13px;
}

.amll-settings.amll-settings-open {
  display: block;
}

.amll-settings.amll-settings-open.amll-settings-shown {
  opacity: 1;
  transform: none;
}

.amll-settings-page {
  display: flex;
  height: 100%;
}

/* --- section list --- */

.amll-settings-nav {
  flex: 0 0 196px;
  min-width: 0;
  padding: 22px 12px;
  background: #f7f7f8;
  border-right: 1px solid #f0f0f0;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.amll-nav-title {
  padding: 0 10px 12px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: .2px;
}

.amll-nav-item {
  display: block;
  width: 100%;
  padding: 9px 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #5b5b5b;
  font-family: inherit;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  transition: background-color calc(.15s * var(--amll-anim, 1)) ease, color calc(.15s * var(--amll-anim, 1)) ease;
}
.amll-nav-item:hover {
  background: rgba(0, 0, 0, .04);
  color: #222;
}
.amll-nav-item.is-on {
  background: #fff;
  color: #ec4141;
  box-shadow: 0 1px 3px rgba(0, 0, 0, .08);
}

/* --- content --- */

.amll-settings-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.amll-settings-head {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 30px 12px;
}

.amll-settings-title {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: .2px;
}

.amll-settings-close {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  -webkit-app-region: no-drag;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 14px;
  background: transparent;
  color: #9a9a9a;
  cursor: pointer;
}

/* Same as the queue's close button: same look, a much larger target. */
.amll-settings-close::after {
  content: '';
  position: absolute;
  inset: -12px;
  border-radius: 50%;
}
.amll-settings-close:hover {
  background: #f2f2f2;
  color: #333;
}

.amll-settings-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 0 30px 28px;
}

/* --- inside the plugin manager -------------------------------------------
 * The manager renders a plugin's config element in its right-hand pane, next to
 * the plugin list. Only the overlay chrome is dropped there (fixed positioning,
 * the close button, the scroll container); the page itself - section list width,
 * paddings, type scale - stays exactly what the player's gear opens.
 * ----------------------------------------------------------------------- */

.amll-settings.amll-settings-docked {
  position: static;
  inset: auto;
  display: block;
  opacity: 1;
  transform: none;
  z-index: auto;
  /* The pane wraps its content in 16px of padding on a tinted background. A
   * settings page is not a card: it fills the pane edge to edge, exactly like it
   * fills the window in the player, so the negative margin cancels that padding
   * and the page's own paddings are the only insets left. */
  background: #fff;
  margin: -16px;
  border-radius: 0;
}

.amll-settings.amll-settings-docked .amll-settings-page {
  height: auto;
  align-items: stretch;
}

.amll-settings.amll-settings-docked .amll-settings-close {
  display: none;
}

.amll-settings.amll-settings-docked .amll-settings-body {
  overflow: visible;
  padding-bottom: 24px;
}

.amll-setting {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 15px 0;
  border-top: 1px solid #f2f2f2;
}
.amll-setting:first-child {
  border-top: 0;
}

.amll-setting-text {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.amll-setting-label {
  font-size: 13.5px;
  color: #222;
}

.amll-setting-hint {
  font-size: 11.5px;
  line-height: 16px;
  color: #a3a3a3;
}

.amll-setting-control {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 10px;
}

/* --- controls --- */

.amll-seg {
  display: flex;
  padding: 2px;
  background: #f4f4f4;
  border-radius: 8px;
}

.amll-seg-btn {
  padding: 6px 12px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: #666;
  font-family: inherit;
  font-size: 12.5px;
  line-height: 1;
  cursor: pointer;
  transition: background-color calc(.15s * var(--amll-anim, 1)) ease, color calc(.15s * var(--amll-anim, 1)) ease;
}
.amll-seg-btn:hover {
  color: #333;
}
.amll-seg-btn.is-on {
  background: #ec4141;
  color: #fff;
  box-shadow: 0 1px 3px rgba(236, 65, 65, .32);
}

.amll-switch {
  position: relative;
  flex: 0 0 auto;
  width: 36px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: #dcdcdc;
  cursor: pointer;
  transition: background-color calc(.18s * var(--amll-anim, 1)) ease;
}
.amll-switch.is-on {
  background: #ec4141;
}
.amll-switch-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, .22);
  transition: transform calc(.18s * var(--amll-anim, 1)) ease;
}
.amll-switch.is-on .amll-switch-knob {
  transform: translateX(16px);
}

.amll-range {
  width: 148px;
  height: 18px;
  margin: 0;
  padding: 0;
  background: transparent;
  -webkit-appearance: none;
  appearance: none;
  cursor: pointer;
}
.amll-range::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 2px;
  background: #ececec;
}
.amll-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 14px;
  height: 14px;
  margin-top: -5px;
  border-radius: 7px;
  border: 1px solid #e3e3e3;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, .2);
}
.amll-range-value {
  min-width: 30px;
  font-size: 12px;
  color: #8c8c8c;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

/* --- about --- */

.amll-about {
  padding: 4px 0 8px;
}

.amll-about-name {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 6px;
}

.amll-about-line {
  padding: 5px 0;
  font-size: 12.5px;
  line-height: 19px;
  color: #6b6b6b;
}

.amll-about-line code {
  padding: 1px 5px;
  border-radius: 4px;
  background: #f4f4f4;
  color: #444;
  font-family: inherit;
  font-size: 12px;
}

.amll-about-link {
  color: #ec4141;
  text-decoration: none;
}
.amll-about-link:hover {
  text-decoration: underline;
}

/* ------------------------------------------------------------------------- *
 * Play queue
 *
 * AMLL Player opens its queue as a sheet over the lyric page; this is the same
 * sheet, fed from the client's own queue instead of the player's local store.
 * ------------------------------------------------------------------------- */

.amll-playlist {
  -webkit-app-region: no-drag;
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 380px;
  max-width: 44%;
  z-index: 5;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  contain: layout style;
  /* Nearly opaque on purpose: at 82% the lyrics behind slid through the panel as it
     opened, which looked like the list itself was flickering. */
  background: rgba(18, 18, 20, .97);
  border-left: 1px solid rgba(255, 255, 255, .07);
  box-shadow: -18px 0 40px rgba(0, 0, 0, .3);
  color: #f4f4f4;
  font-family: inherit;
  opacity: 0;
  transform: translateX(102%) translateZ(0);
  /* A backdrop blur on a panel that slides has to be recomputed every frame, and that
     cost is what made opening the queue hitch. The background is already 82% opaque,
     so the blur was barely visible anyway. */
  will-change: transform, opacity;
  backface-visibility: hidden;
  transition: transform calc(.3s * var(--amll-anim, 1)) cubic-bezier(.4, 0, .2, 1), opacity calc(.24s * var(--amll-anim, 1)) ease;
  pointer-events: none;
}

.amll-playlist.amll-playlist-shown {
  opacity: 1;
  transform: translateZ(0);
  pointer-events: auto;
}

.amll-playlist-head {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 14px 12px 20px;
}

.amll-playlist-heading {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}

.amll-playlist-title {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: .2px;
}

.amll-playlist-count {
  font-size: 12px;
  color: rgba(255, 255, 255, .42);
}

.amll-playlist-close {
  flex: 0 0 auto;
  position: relative;
  -webkit-app-region: no-drag;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, .06);
  color: rgba(255, 255, 255, .66);
  font-size: 16px;
  line-height: 24px;
  cursor: pointer;
  transition: background-color calc(.15s * var(--amll-anim, 1)) ease, color calc(.15s * var(--amll-anim, 1)) ease;
}

/* The visible button stays the same size; the clickable area grows, because a 26px
   circle in the corner is a hard target. */
.amll-playlist-close::after {
  content: '';
  position: absolute;
  inset: -12px;
  border-radius: 50%;
}

.amll-playlist-close:hover {
  background: rgba(255, 255, 255, .14);
  color: #fff;
}

.amll-playlist-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 2px 8px 18px;
}

.amll-playlist-body::-webkit-scrollbar {
  width: 8px;
}

.amll-playlist-body::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, .14);
  border-radius: 4px;
}

.amll-playlist-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 10px;
  cursor: pointer;
  transition: background-color calc(.14s * var(--amll-anim, 1)) ease;
}

.amll-playlist-row:hover {
  background: rgba(255, 255, 255, .07);
}

.amll-playlist-row-active {
  background: rgba(255, 255, 255, .1);
}

.amll-playlist-index {
  flex: 0 0 20px;
  text-align: right;
  font-size: 12px;
  color: rgba(255, 255, 255, .34);
  font-variant-numeric: tabular-nums;
}

.amll-playlist-row-active .amll-playlist-index {
  color: rgba(255, 255, 255, .82);
}

.amll-playlist-text {
  flex: 1 1 auto;
  min-width: 0;
}

.amll-playlist-name {
  font-size: 13.5px;
  line-height: 18px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: rgba(255, 255, 255, .9);
}

.amll-playlist-row-active .amll-playlist-name {
  color: #fff;
  font-weight: 600;
}

.amll-playlist-artist {
  margin-top: 2px;
  font-size: 11.5px;
  line-height: 16px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: rgba(255, 255, 255, .42);
}

/* Song switch. -DaA0W_lyric is AMLL Player's own lyric column (vendored
   amll-react-full.css); fading that column is what its hideLyric state does, but here
   it covers a track change. Opacity only, so the compositor keeps the animation running
   while the client blocks its main thread for 130-180 ms to swap players - that block is
   what used to freeze AMLL's spring animation after two or three frames. */
.amll-ui .-DaA0W_lyric {
  transition: filter calc(.2s * var(--amll-anim, 1)) cubic-bezier(.4, 0, .2, 1);
}

.amll-ui.amll-switching .-DaA0W_lyric {
  /* The column's opacity is driven from inside the library and reports as 1 even when
     an !important declaration is applied, so the fade is done with filter opacity:
     that is ours alone, it is composited, and it keeps running while the client blocks
     the main thread to swap players. */
  filter: opacity(0) !important;
  will-change: filter;
  transition-duration: calc(.13s * var(--amll-anim, 1)) !important;
}

.amll-playlist-time {
  flex: 0 0 auto;
  font-size: 11.5px;
  color: rgba(255, 255, 255, .34);
  font-variant-numeric: tabular-nums;
}
`;

  // src/amll-loader.js
  var BUNDLE_NAME = "amll-ui.bundle.js";
  function report(step, path, tookMs, length, error) {
    if (typeof window.__amllDiag === "function") {
      window.__amllDiag({ event: "loader", step, path, tookMs, length, error: error || null });
    }
  }
  var RELATIVE_DIRS = ["plugins_runtime/amll-lyrics", "plugins/amll-lyrics"];
  var READ_TIMEOUT = 5e3;
  function withTimeout(promise, ms, label) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(label + " timed out after " + ms + "ms")), ms);
      promise.then(
        (value) => {
          clearTimeout(timer);
          resolve(value);
        },
        (error) => {
          clearTimeout(timer);
          reject(error);
        }
      );
    });
  }
  var FALLBACK_PATHS = [];
  var pending = null;
  async function resolveBase() {
    try {
      const api = window.betterncm && window.betterncm.app;
      if (!api || typeof api.getDataPath !== "function") return "";
      const path = await api.getDataPath();
      return path ? String(path).replace(/[\\/]+$/, "") : "";
    } catch (error) {
      return "";
    }
  }
  async function readSource() {
    const fs = window.betterncm && window.betterncm.fs;
    if (!fs || typeof fs.readFileText !== "function") throw new Error("betterncm.fs is unavailable");
    const base = await resolveBase();
    const paths = [];
    if (base) {
      for (const dir of RELATIVE_DIRS) paths.push(`${base}/${dir}/${BUNDLE_NAME}`);
    }
    for (const path of FALLBACK_PATHS) paths.push(path);
    const failures = [];
    for (const path of paths) {
      const startedAt = Date.now();
      try {
        report("read-start", path, 0, 0);
        const source = await withTimeout(Promise.resolve(fs.readFileText(path)), READ_TIMEOUT, "read");
        report("read-done", path, Date.now() - startedAt, typeof source === "string" ? source.length : -1);
        report("read", path, Date.now() - startedAt, typeof source === "string" ? source.length : -1);
        if (typeof source === "string" && source.length > 1024) return source;
        failures.push(`${path}: ${String(source).slice(0, 40)}`);
      } catch (error) {
        report("read-failed", path, Date.now() - startedAt, -1, error && error.message || String(error));
        failures.push(`${path}: ${error && error.message || error}`);
      }
    }
    throw new Error("AMLL bundle not found (" + failures.slice(0, 3).join("; ") + ")");
  }
  function loadAmll() {
    if (window.__AMLL_UI && window.__AMLL_UI.mount) return Promise.resolve(window.__AMLL_UI);
    if (pending) return pending;
    pending = readSource().then((source) => {
      const startedAt = Date.now();
      new Function(source)();
      report("evaluated", "", Date.now() - startedAt, source.length);
      if (!window.__AMLL_UI || !window.__AMLL_UI.mount) {
        throw new Error("bundle did not expose the AMLL Player UI");
      }
      return window.__AMLL_UI;
    }).catch((error) => {
      pending = null;
      throw error;
    });
    return pending;
  }

  // node_modules/pako/dist/pako.mjs
  var Z_FIXED$1 = 4;
  var Z_BINARY = 0;
  var Z_TEXT = 1;
  var Z_UNKNOWN = 2;
  function zero$1(buf) {
    let len = buf.length;
    while (--len >= 0) buf[len] = 0;
  }
  var STORED_BLOCK = 0;
  var STATIC_TREES = 1;
  var DYN_TREES = 2;
  var LENGTH_CODES = 29;
  var LITERALS = 256;
  var L_CODES = 286;
  var D_CODES = 30;
  var BL_CODES = 19;
  var HEAP_SIZE$1 = 573;
  var MAX_BITS = 15;
  var Buf_size = 16;
  var END_BLOCK = 256;
  var REP_3_6 = 16;
  var REPZ_3_10 = 17;
  var REPZ_11_138 = 18;
  var extra_lbits = new Uint8Array([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    4,
    4,
    4,
    4,
    5,
    5,
    5,
    5,
    0
  ]);
  var extra_dbits = new Uint8Array([
    0,
    0,
    0,
    0,
    1,
    1,
    2,
    2,
    3,
    3,
    4,
    4,
    5,
    5,
    6,
    6,
    7,
    7,
    8,
    8,
    9,
    9,
    10,
    10,
    11,
    11,
    12,
    12,
    13,
    13
  ]);
  var extra_blbits = new Uint8Array([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    2,
    3,
    7
  ]);
  var bl_order = new Uint8Array([
    16,
    17,
    18,
    0,
    8,
    7,
    9,
    6,
    10,
    5,
    11,
    4,
    12,
    3,
    13,
    2,
    14,
    1,
    15
  ]);
  var DIST_CODE_LEN = 512;
  var static_ltree = new Array(288 * 2);
  zero$1(static_ltree);
  var static_dtree = new Array(D_CODES * 2);
  zero$1(static_dtree);
  var _dist_code = new Array(DIST_CODE_LEN);
  zero$1(_dist_code);
  var _length_code = new Array(256);
  zero$1(_length_code);
  var base_length = new Array(LENGTH_CODES);
  zero$1(base_length);
  var base_dist = new Array(D_CODES);
  zero$1(base_dist);
  var d_code = (dist) => {
    return dist < 256 ? _dist_code[dist] : _dist_code[256 + (dist >>> 7)];
  };
  var put_short = (s, w) => {
    s.pending_buf[s.pending++] = w & 255;
    s.pending_buf[s.pending++] = w >>> 8 & 255;
  };
  var send_bits = (s, value, length) => {
    if (s.bi_valid > Buf_size - length) {
      s.bi_buf |= value << s.bi_valid & 65535;
      put_short(s, s.bi_buf);
      s.bi_buf = value >> Buf_size - s.bi_valid;
      s.bi_valid += length - Buf_size;
    } else {
      s.bi_buf |= value << s.bi_valid & 65535;
      s.bi_valid += length;
    }
  };
  var send_code = (s, c, tree) => {
    send_bits(s, tree[c * 2], tree[c * 2 + 1]);
  };
  var bi_reverse = (code, len) => {
    let res = 0;
    do {
      res |= code & 1;
      code >>>= 1;
      res <<= 1;
    } while (--len > 0);
    return res >>> 1;
  };
  var gen_bitlen = (s, desc) => {
    const tree = desc.dyn_tree;
    const max_code = desc.max_code;
    const stree = desc.stat_desc.static_tree;
    const has_stree = desc.stat_desc.has_stree;
    const extra = desc.stat_desc.extra_bits;
    const base = desc.stat_desc.extra_base;
    const max_length = desc.stat_desc.max_length;
    let h;
    let n, m;
    let bits;
    let xbits;
    let f;
    let overflow = 0;
    for (bits = 0; bits <= MAX_BITS; bits++) s.bl_count[bits] = 0;
    tree[s.heap[s.heap_max] * 2 + 1] = 0;
    for (h = s.heap_max + 1; h < HEAP_SIZE$1; h++) {
      n = s.heap[h];
      bits = tree[tree[n * 2 + 1] * 2 + 1] + 1;
      if (bits > max_length) {
        bits = max_length;
        overflow++;
      }
      tree[n * 2 + 1] = bits;
      if (n > max_code) continue;
      s.bl_count[bits]++;
      xbits = 0;
      if (n >= base) xbits = extra[n - base];
      f = tree[n * 2];
      s.opt_len += f * (bits + xbits);
      if (has_stree) s.static_len += f * (stree[n * 2 + 1] + xbits);
    }
    if (overflow === 0) return;
    do {
      bits = max_length - 1;
      while (s.bl_count[bits] === 0) bits--;
      s.bl_count[bits]--;
      s.bl_count[bits + 1] += 2;
      s.bl_count[max_length]--;
      overflow -= 2;
    } while (overflow > 0);
    for (bits = max_length; bits !== 0; bits--) {
      n = s.bl_count[bits];
      while (n !== 0) {
        m = s.heap[--h];
        if (m > max_code) continue;
        if (tree[m * 2 + 1] !== bits) {
          s.opt_len += (bits - tree[m * 2 + 1]) * tree[m * 2];
          tree[m * 2 + 1] = bits;
        }
        n--;
      }
    }
  };
  var gen_codes = (tree, max_code, bl_count) => {
    const next_code = new Array(16);
    let code = 0;
    let bits;
    let n;
    for (bits = 1; bits <= MAX_BITS; bits++) {
      code = code + bl_count[bits - 1] << 1;
      next_code[bits] = code;
    }
    for (n = 0; n <= max_code; n++) {
      let len = tree[n * 2 + 1];
      if (len === 0) continue;
      tree[n * 2] = bi_reverse(next_code[len]++, len);
    }
  };
  var init_block = (s) => {
    let n;
    for (n = 0; n < L_CODES; n++) s.dyn_ltree[n * 2] = 0;
    for (n = 0; n < D_CODES; n++) s.dyn_dtree[n * 2] = 0;
    for (n = 0; n < BL_CODES; n++) s.bl_tree[n * 2] = 0;
    s.dyn_ltree[END_BLOCK * 2] = 1;
    s.opt_len = s.static_len = 0;
    s.sym_next = s.matches = 0;
  };
  var bi_windup = (s) => {
    if (s.bi_valid > 8) put_short(s, s.bi_buf);
    else if (s.bi_valid > 0) s.pending_buf[s.pending++] = s.bi_buf;
    s.bi_buf = 0;
    s.bi_valid = 0;
  };
  var smaller = (tree, n, m, depth) => {
    const _n2 = n * 2;
    const _m2 = m * 2;
    return tree[_n2] < tree[_m2] || tree[_n2] === tree[_m2] && depth[n] <= depth[m];
  };
  var pqdownheap = (s, tree, k) => {
    const v = s.heap[k];
    let j = k << 1;
    while (j <= s.heap_len) {
      if (j < s.heap_len && smaller(tree, s.heap[j + 1], s.heap[j], s.depth)) j++;
      if (smaller(tree, v, s.heap[j], s.depth)) break;
      s.heap[k] = s.heap[j];
      k = j;
      j <<= 1;
    }
    s.heap[k] = v;
  };
  var compress_block = (s, ltree, dtree) => {
    let dist;
    let lc;
    let sx = 0;
    let code;
    let extra;
    if (s.sym_next !== 0) do {
      dist = s.pending_buf[s.sym_buf + sx++] & 255;
      dist += (s.pending_buf[s.sym_buf + sx++] & 255) << 8;
      lc = s.pending_buf[s.sym_buf + sx++];
      if (dist === 0) send_code(s, lc, ltree);
      else {
        code = _length_code[lc];
        send_code(s, code + LITERALS + 1, ltree);
        extra = extra_lbits[code];
        if (extra !== 0) {
          lc -= base_length[code];
          send_bits(s, lc, extra);
        }
        dist--;
        code = d_code(dist);
        send_code(s, code, dtree);
        extra = extra_dbits[code];
        if (extra !== 0) {
          dist -= base_dist[code];
          send_bits(s, dist, extra);
        }
      }
    } while (sx < s.sym_next);
    send_code(s, END_BLOCK, ltree);
  };
  var build_tree = (s, desc) => {
    const tree = desc.dyn_tree;
    const stree = desc.stat_desc.static_tree;
    const has_stree = desc.stat_desc.has_stree;
    const elems = desc.stat_desc.elems;
    let n, m;
    let max_code = -1;
    let node;
    s.heap_len = 0;
    s.heap_max = HEAP_SIZE$1;
    for (n = 0; n < elems; n++) if (tree[n * 2] !== 0) {
      s.heap[++s.heap_len] = max_code = n;
      s.depth[n] = 0;
    } else tree[n * 2 + 1] = 0;
    while (s.heap_len < 2) {
      node = s.heap[++s.heap_len] = max_code < 2 ? ++max_code : 0;
      tree[node * 2] = 1;
      s.depth[node] = 0;
      s.opt_len--;
      if (has_stree) s.static_len -= stree[node * 2 + 1];
    }
    desc.max_code = max_code;
    for (n = s.heap_len >> 1; n >= 1; n--) pqdownheap(s, tree, n);
    node = elems;
    do {
      n = s.heap[1];
      s.heap[1] = s.heap[s.heap_len--];
      pqdownheap(s, tree, 1);
      m = s.heap[1];
      s.heap[--s.heap_max] = n;
      s.heap[--s.heap_max] = m;
      tree[node * 2] = tree[n * 2] + tree[m * 2];
      s.depth[node] = (s.depth[n] >= s.depth[m] ? s.depth[n] : s.depth[m]) + 1;
      tree[n * 2 + 1] = tree[m * 2 + 1] = node;
      s.heap[1] = node++;
      pqdownheap(s, tree, 1);
    } while (s.heap_len >= 2);
    s.heap[--s.heap_max] = s.heap[1];
    gen_bitlen(s, desc);
    gen_codes(tree, max_code, s.bl_count);
  };
  var scan_tree = (s, tree, max_code) => {
    let n;
    let prevlen = -1;
    let curlen;
    let nextlen = tree[1];
    let count = 0;
    let max_count = 7;
    let min_count = 4;
    if (nextlen === 0) {
      max_count = 138;
      min_count = 3;
    }
    tree[(max_code + 1) * 2 + 1] = 65535;
    for (n = 0; n <= max_code; n++) {
      curlen = nextlen;
      nextlen = tree[(n + 1) * 2 + 1];
      if (++count < max_count && curlen === nextlen) continue;
      else if (count < min_count) s.bl_tree[curlen * 2] += count;
      else if (curlen !== 0) {
        if (curlen !== prevlen) s.bl_tree[curlen * 2]++;
        s.bl_tree[REP_3_6 * 2]++;
      } else if (count <= 10) s.bl_tree[REPZ_3_10 * 2]++;
      else s.bl_tree[REPZ_11_138 * 2]++;
      count = 0;
      prevlen = curlen;
      if (nextlen === 0) {
        max_count = 138;
        min_count = 3;
      } else if (curlen === nextlen) {
        max_count = 6;
        min_count = 3;
      } else {
        max_count = 7;
        min_count = 4;
      }
    }
  };
  var send_tree = (s, tree, max_code) => {
    let n;
    let prevlen = -1;
    let curlen;
    let nextlen = tree[1];
    let count = 0;
    let max_count = 7;
    let min_count = 4;
    if (nextlen === 0) {
      max_count = 138;
      min_count = 3;
    }
    for (n = 0; n <= max_code; n++) {
      curlen = nextlen;
      nextlen = tree[(n + 1) * 2 + 1];
      if (++count < max_count && curlen === nextlen) continue;
      else if (count < min_count) do
        send_code(s, curlen, s.bl_tree);
      while (--count !== 0);
      else if (curlen !== 0) {
        if (curlen !== prevlen) {
          send_code(s, curlen, s.bl_tree);
          count--;
        }
        send_code(s, REP_3_6, s.bl_tree);
        send_bits(s, count - 3, 2);
      } else if (count <= 10) {
        send_code(s, REPZ_3_10, s.bl_tree);
        send_bits(s, count - 3, 3);
      } else {
        send_code(s, REPZ_11_138, s.bl_tree);
        send_bits(s, count - 11, 7);
      }
      count = 0;
      prevlen = curlen;
      if (nextlen === 0) {
        max_count = 138;
        min_count = 3;
      } else if (curlen === nextlen) {
        max_count = 6;
        min_count = 3;
      } else {
        max_count = 7;
        min_count = 4;
      }
    }
  };
  var build_bl_tree = (s) => {
    let max_blindex;
    scan_tree(s, s.dyn_ltree, s.l_desc.max_code);
    scan_tree(s, s.dyn_dtree, s.d_desc.max_code);
    build_tree(s, s.bl_desc);
    for (max_blindex = BL_CODES - 1; max_blindex >= 3; max_blindex--) if (s.bl_tree[bl_order[max_blindex] * 2 + 1] !== 0) break;
    s.opt_len += 3 * (max_blindex + 1) + 5 + 5 + 4;
    return max_blindex;
  };
  var send_all_trees = (s, lcodes, dcodes, blcodes) => {
    let rank;
    send_bits(s, lcodes - 257, 5);
    send_bits(s, dcodes - 1, 5);
    send_bits(s, blcodes - 4, 4);
    for (rank = 0; rank < blcodes; rank++) send_bits(s, s.bl_tree[bl_order[rank] * 2 + 1], 3);
    send_tree(s, s.dyn_ltree, lcodes - 1);
    send_tree(s, s.dyn_dtree, dcodes - 1);
  };
  var detect_data_type = (s) => {
    let block_mask = 4093624447;
    let n;
    for (n = 0; n <= 31; n++, block_mask >>>= 1) if (block_mask & 1 && s.dyn_ltree[n * 2] !== 0) return Z_BINARY;
    if (s.dyn_ltree[18] !== 0 || s.dyn_ltree[20] !== 0 || s.dyn_ltree[26] !== 0) return Z_TEXT;
    for (n = 32; n < LITERALS; n++) if (s.dyn_ltree[n * 2] !== 0) return Z_TEXT;
    return Z_BINARY;
  };
  var _tr_stored_block = (s, buf, stored_len, last) => {
    send_bits(s, (STORED_BLOCK << 1) + (last ? 1 : 0), 3);
    bi_windup(s);
    put_short(s, stored_len);
    put_short(s, ~stored_len);
    if (stored_len) s.pending_buf.set(s.window.subarray(buf, buf + stored_len), s.pending);
    s.pending += stored_len;
  };
  var _tr_flush_block = (s, buf, stored_len, last) => {
    let opt_lenb, static_lenb;
    let max_blindex = 0;
    if (s.level > 0) {
      if (s.strm.data_type === Z_UNKNOWN) s.strm.data_type = detect_data_type(s);
      build_tree(s, s.l_desc);
      build_tree(s, s.d_desc);
      max_blindex = build_bl_tree(s);
      opt_lenb = s.opt_len + 3 + 7 >>> 3;
      static_lenb = s.static_len + 3 + 7 >>> 3;
      if (static_lenb <= opt_lenb || s.strategy === Z_FIXED$1) opt_lenb = static_lenb;
    } else opt_lenb = static_lenb = stored_len + 5;
    if (stored_len + 4 <= opt_lenb && buf !== -1) _tr_stored_block(s, buf, stored_len, last);
    else if (s.strategy === Z_FIXED$1 || static_lenb === opt_lenb) {
      send_bits(s, (STATIC_TREES << 1) + (last ? 1 : 0), 3);
      compress_block(s, static_ltree, static_dtree);
    } else {
      send_bits(s, (DYN_TREES << 1) + (last ? 1 : 0), 3);
      send_all_trees(s, s.l_desc.max_code + 1, s.d_desc.max_code + 1, max_blindex + 1);
      compress_block(s, s.dyn_ltree, s.dyn_dtree);
    }
    init_block(s);
    if (last) bi_windup(s);
  };
  var _tr_tally = (s, dist, lc) => {
    s.pending_buf[s.sym_buf + s.sym_next++] = dist;
    s.pending_buf[s.sym_buf + s.sym_next++] = dist >> 8;
    s.pending_buf[s.sym_buf + s.sym_next++] = lc;
    if (dist === 0) s.dyn_ltree[lc * 2]++;
    else {
      s.matches++;
      dist--;
      s.dyn_ltree[(_length_code[lc] + LITERALS + 1) * 2]++;
      s.dyn_dtree[d_code(dist) * 2]++;
    }
    return s.sym_next === s.sym_end;
  };
  var adler32 = (adler, buf, len, pos) => {
    let s1 = adler & 65535 | 0, s2 = adler >>> 16 & 65535 | 0, n = 0;
    while (len !== 0) {
      n = len > 2e3 ? 2e3 : len;
      len -= n;
      do {
        s1 = s1 + buf[pos++] | 0;
        s2 = s2 + s1 | 0;
      } while (--n);
      s1 %= 65521;
      s2 %= 65521;
    }
    return s1 | s2 << 16 | 0;
  };
  var makeTable = () => {
    const table = new Uint32Array(256 * 8);
    let c;
    for (let n = 0; n < 256; n++) {
      c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
      table[n] = c;
    }
    for (let n = 0; n < 256; n++) {
      c = table[n];
      for (let k = 256; k < 256 * 8; k += 256) {
        c = table[c & 255] ^ c >>> 8;
        table[k + n] = c;
      }
    }
    return table;
  };
  var crcTable = makeTable();
  var crc32 = (crc, buf, len, pos) => {
    const t = crcTable;
    const end = pos + len;
    let i = pos;
    crc ^= -1;
    for (const end8 = end - 7; i < end8; i += 8) {
      crc ^= buf[i] | buf[i + 1] << 8 | buf[i + 2] << 16 | buf[i + 3] << 24;
      crc = t[1792 + (crc & 255)] ^ t[1536 + (crc >>> 8 & 255)] ^ t[1280 + (crc >>> 16 & 255)] ^ t[1024 + (crc >>> 24)] ^ t[768 + buf[i + 4]] ^ t[512 + buf[i + 5]] ^ t[256 + buf[i + 6]] ^ t[buf[i + 7]];
    }
    for (; i < end; i++) crc = crc >>> 8 ^ t[(crc ^ buf[i]) & 255];
    return crc ^ -1;
  };
  var MIN_MATCH = 3;
  var MAX_MATCH = 258;
  var MIN_LOOKAHEAD = 262;
  var BS_NEED_MORE = 1;
  var BS_BLOCK_DONE = 2;
  var BS_FINISH_STARTED = 3;
  var BS_FINISH_DONE = 4;
  var slide_hash = (s) => {
    let n, m;
    let p;
    let wsize = s.w_size;
    n = s.hash_size;
    p = n;
    do {
      m = s.head[--p];
      s.head[p] = m >= wsize ? m - wsize : 0;
    } while (--n);
    n = wsize;
    p = n;
    do {
      m = s.prev[--p];
      s.prev[p] = m >= wsize ? m - wsize : 0;
    } while (--n);
  };
  var HASH = (s, prev, data) => (prev << s.hash_shift ^ data) & s.hash_mask;
  var INSERT_STRING = (s, str) => {
    let h;
    if (s.legacy_hash) h = s.ins_h = HASH(s, s.ins_h, s.window[str + MIN_MATCH - 1]);
    else {
      const w = s.window;
      const value = w[str] | w[str + 1] << 8 | w[str + 2] << 16 | w[str + 3] << 24;
      h = s.ins_h = Math.imul(value, 66521) + 66521 >>> 16 & s.hash_mask;
    }
    const hash_head = s.prev[str & s.w_mask] = s.head[h];
    s.head[h] = str;
    return hash_head;
  };
  var flush_pending = (strm) => {
    const s = strm.state;
    let len = s.pending;
    if (len > strm.avail_out) len = strm.avail_out;
    if (len === 0) return;
    strm.output.set(s.pending_buf.subarray(s.pending_out, s.pending_out + len), strm.next_out);
    strm.next_out += len;
    s.pending_out += len;
    strm.total_out += len;
    strm.avail_out -= len;
    s.pending -= len;
    if (s.pending === 0) s.pending_out = 0;
  };
  var flush_block_only = (s, last) => {
    _tr_flush_block(s, s.block_start >= 0 ? s.block_start : -1, s.strstart - s.block_start, last);
    s.block_start = s.strstart;
    flush_pending(s.strm);
  };
  var read_buf = (strm, buf, start, size) => {
    let len = strm.avail_in;
    if (len > size) len = size;
    if (len === 0) return 0;
    strm.avail_in -= len;
    buf.set(strm.input.subarray(strm.next_in, strm.next_in + len), start);
    if (strm.state.wrap === 1) strm.adler = adler32(strm.adler, buf, len, start);
    else if (strm.state.wrap === 2) strm.adler = crc32(strm.adler, buf, len, start);
    strm.next_in += len;
    strm.total_in += len;
    return len;
  };
  var longest_match = (s, cur_match) => {
    let chain_length = s.max_chain_length;
    let scan = s.strstart;
    let match;
    let len;
    let best_len = s.prev_length;
    let nice_match = s.nice_match;
    const limit = s.strstart > s.w_size - MIN_LOOKAHEAD ? s.strstart - (s.w_size - MIN_LOOKAHEAD) : 0;
    const _win = s.window;
    const wmask = s.w_mask;
    const prev = s.prev;
    const strend = s.strstart + MAX_MATCH;
    let scan_end1 = _win[scan + best_len - 1];
    let scan_end = _win[scan + best_len];
    if (s.prev_length >= s.good_match) chain_length >>= 2;
    if (nice_match > s.lookahead) nice_match = s.lookahead;
    do {
      match = cur_match;
      if (_win[match + best_len] !== scan_end || _win[match + best_len - 1] !== scan_end1 || _win[match] !== _win[scan] || _win[++match] !== _win[scan + 1]) continue;
      scan += 2;
      match++;
      do
        ;
      while (_win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && scan < strend);
      len = MAX_MATCH - (strend - scan);
      scan = strend - MAX_MATCH;
      if (len > best_len) {
        s.match_start = cur_match;
        best_len = len;
        if (len >= nice_match) break;
        scan_end1 = _win[scan + best_len - 1];
        scan_end = _win[scan + best_len];
      }
    } while ((cur_match = prev[cur_match & wmask]) > limit && --chain_length !== 0);
    if (best_len <= s.lookahead) return best_len;
    return s.lookahead;
  };
  var fill_window = (s) => {
    const _w_size = s.w_size;
    let n, more, str;
    do {
      more = s.window_size - s.lookahead - s.strstart;
      if (s.strstart >= _w_size + (_w_size - MIN_LOOKAHEAD)) {
        s.window.set(s.window.subarray(_w_size, _w_size + _w_size - more), 0);
        s.match_start -= _w_size;
        s.strstart -= _w_size;
        s.block_start -= _w_size;
        if (s.insert > s.strstart) s.insert = s.strstart;
        slide_hash(s);
        more += _w_size;
      }
      if (s.strm.avail_in === 0) break;
      n = read_buf(s.strm, s.window, s.strstart + s.lookahead, more);
      s.lookahead += n;
      if (!s.legacy_hash) {
        if (s.lookahead + s.insert > MIN_MATCH) {
          str = s.strstart - s.insert;
          while (s.insert) {
            INSERT_STRING(s, str);
            str++;
            s.insert--;
            if (s.lookahead + s.insert <= MIN_MATCH) break;
          }
        }
      } else if (s.lookahead + s.insert >= MIN_MATCH) {
        str = s.strstart - s.insert;
        s.ins_h = s.window[str];
        s.ins_h = HASH(s, s.ins_h, s.window[str + 1]);
        while (s.insert) {
          INSERT_STRING(s, str);
          str++;
          s.insert--;
          if (s.lookahead + s.insert < MIN_MATCH) break;
        }
      }
    } while (s.lookahead < MIN_LOOKAHEAD && s.strm.avail_in !== 0);
  };
  var deflate_stored = (s, flush) => {
    let min_block = s.pending_buf_size - 5 > s.w_size ? s.w_size : s.pending_buf_size - 5;
    let len, left, have, last = 0;
    let used = s.strm.avail_in;
    do {
      len = 65535;
      have = s.bi_valid + 42 >> 3;
      if (s.strm.avail_out < have) break;
      have = s.strm.avail_out - have;
      left = s.strstart - s.block_start;
      if (len > left + s.strm.avail_in) len = left + s.strm.avail_in;
      if (len > have) len = have;
      if (len < min_block && (len === 0 && flush !== 4 || flush === 0 || len !== left + s.strm.avail_in)) break;
      last = flush === 4 && len === left + s.strm.avail_in ? 1 : 0;
      _tr_stored_block(s, 0, 0, last);
      s.pending_buf[s.pending - 4] = len;
      s.pending_buf[s.pending - 3] = len >> 8;
      s.pending_buf[s.pending - 2] = ~len;
      s.pending_buf[s.pending - 1] = ~len >> 8;
      flush_pending(s.strm);
      if (left) {
        if (left > len) left = len;
        s.strm.output.set(s.window.subarray(s.block_start, s.block_start + left), s.strm.next_out);
        s.strm.next_out += left;
        s.strm.avail_out -= left;
        s.strm.total_out += left;
        s.block_start += left;
        len -= left;
      }
      if (len) {
        read_buf(s.strm, s.strm.output, s.strm.next_out, len);
        s.strm.next_out += len;
        s.strm.avail_out -= len;
        s.strm.total_out += len;
      }
    } while (last === 0);
    used -= s.strm.avail_in;
    if (used) {
      if (used >= s.w_size) {
        s.matches = 2;
        s.window.set(s.strm.input.subarray(s.strm.next_in - s.w_size, s.strm.next_in), 0);
        s.strstart = s.w_size;
        s.insert = s.strstart;
      } else {
        if (s.window_size - s.strstart <= used) {
          s.strstart -= s.w_size;
          s.window.set(s.window.subarray(s.w_size, s.w_size + s.strstart), 0);
          if (s.matches < 2) s.matches++;
          if (s.insert > s.strstart) s.insert = s.strstart;
        }
        s.window.set(s.strm.input.subarray(s.strm.next_in - used, s.strm.next_in), s.strstart);
        s.strstart += used;
        s.insert += used > s.w_size - s.insert ? s.w_size - s.insert : used;
      }
      s.block_start = s.strstart;
    }
    if (s.high_water < s.strstart) s.high_water = s.strstart;
    if (last) return BS_FINISH_DONE;
    if (flush !== 0 && flush !== 4 && s.strm.avail_in === 0 && s.strstart === s.block_start) return BS_BLOCK_DONE;
    have = s.window_size - s.strstart;
    if (s.strm.avail_in > have && s.block_start >= s.w_size) {
      s.block_start -= s.w_size;
      s.strstart -= s.w_size;
      s.window.set(s.window.subarray(s.w_size, s.w_size + s.strstart), 0);
      if (s.matches < 2) s.matches++;
      have += s.w_size;
      if (s.insert > s.strstart) s.insert = s.strstart;
    }
    if (have > s.strm.avail_in) have = s.strm.avail_in;
    if (have) {
      read_buf(s.strm, s.window, s.strstart, have);
      s.strstart += have;
      s.insert += have > s.w_size - s.insert ? s.w_size - s.insert : have;
    }
    if (s.high_water < s.strstart) s.high_water = s.strstart;
    have = s.bi_valid + 42 >> 3;
    have = s.pending_buf_size - have > 65535 ? 65535 : s.pending_buf_size - have;
    min_block = have > s.w_size ? s.w_size : have;
    left = s.strstart - s.block_start;
    if (left >= min_block || (left || flush === 4) && flush !== 0 && s.strm.avail_in === 0 && left <= have) {
      len = left > have ? have : left;
      last = flush === 4 && s.strm.avail_in === 0 && len === left ? 1 : 0;
      _tr_stored_block(s, s.block_start, len, last);
      s.block_start += len;
      flush_pending(s.strm);
    }
    return last ? BS_FINISH_STARTED : BS_NEED_MORE;
  };
  var deflate_fast = (s, flush) => {
    let hash_head;
    let bflush;
    for (; ; ) {
      if (s.lookahead < MIN_LOOKAHEAD) {
        fill_window(s);
        if (s.lookahead < MIN_LOOKAHEAD && flush === 0) return BS_NEED_MORE;
        if (s.lookahead === 0) break;
      }
      hash_head = 0;
      if (s.lookahead >= MIN_MATCH) hash_head = INSERT_STRING(s, s.strstart);
      if (hash_head !== 0 && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) s.match_length = longest_match(s, hash_head);
      if (s.match_length >= MIN_MATCH) {
        bflush = _tr_tally(s, s.strstart - s.match_start, s.match_length - MIN_MATCH);
        s.lookahead -= s.match_length;
        if (s.match_length <= s.max_lazy_match && s.lookahead >= MIN_MATCH) {
          s.match_length--;
          do {
            s.strstart++;
            hash_head = INSERT_STRING(s, s.strstart);
          } while (--s.match_length !== 0);
          s.strstart++;
        } else {
          s.strstart += s.match_length;
          s.match_length = 0;
          if (s.legacy_hash) {
            s.ins_h = s.window[s.strstart];
            s.ins_h = HASH(s, s.ins_h, s.window[s.strstart + 1]);
          }
        }
      } else {
        bflush = _tr_tally(s, 0, s.window[s.strstart]);
        s.lookahead--;
        s.strstart++;
      }
      if (bflush) {
        flush_block_only(s, false);
        if (s.strm.avail_out === 0) return BS_NEED_MORE;
      }
    }
    s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
    if (flush === 4) {
      flush_block_only(s, true);
      if (s.strm.avail_out === 0) return BS_FINISH_STARTED;
      return BS_FINISH_DONE;
    }
    if (s.sym_next) {
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) return BS_NEED_MORE;
    }
    return BS_BLOCK_DONE;
  };
  var deflate_slow = (s, flush) => {
    let hash_head;
    let bflush;
    let max_insert;
    for (; ; ) {
      if (s.lookahead < MIN_LOOKAHEAD) {
        fill_window(s);
        if (s.lookahead < MIN_LOOKAHEAD && flush === 0) return BS_NEED_MORE;
        if (s.lookahead === 0) break;
      }
      hash_head = 0;
      if (s.lookahead >= MIN_MATCH) hash_head = INSERT_STRING(s, s.strstart);
      s.prev_length = s.match_length;
      s.prev_match = s.match_start;
      s.match_length = MIN_MATCH - 1;
      if (hash_head !== 0 && s.prev_length < s.max_lazy_match && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) {
        s.match_length = longest_match(s, hash_head);
        if (s.match_length <= 5 && (s.strategy === 1 || s.match_length === MIN_MATCH && s.strstart - s.match_start > 4096)) s.match_length = MIN_MATCH - 1;
      }
      if (s.prev_length >= MIN_MATCH && s.match_length <= s.prev_length) {
        max_insert = s.strstart + s.lookahead - MIN_MATCH;
        bflush = _tr_tally(s, s.strstart - 1 - s.prev_match, s.prev_length - MIN_MATCH);
        s.lookahead -= s.prev_length - 1;
        s.prev_length -= 2;
        do
          if (++s.strstart <= max_insert) hash_head = INSERT_STRING(s, s.strstart);
        while (--s.prev_length !== 0);
        s.match_available = 0;
        s.match_length = MIN_MATCH - 1;
        s.strstart++;
        if (bflush) {
          flush_block_only(s, false);
          if (s.strm.avail_out === 0) return BS_NEED_MORE;
        }
      } else if (s.match_available) {
        bflush = _tr_tally(s, 0, s.window[s.strstart - 1]);
        if (bflush)
          flush_block_only(s, false);
        s.strstart++;
        s.lookahead--;
        if (s.strm.avail_out === 0) return BS_NEED_MORE;
      } else {
        s.match_available = 1;
        s.strstart++;
        s.lookahead--;
      }
    }
    if (s.match_available) {
      bflush = _tr_tally(s, 0, s.window[s.strstart - 1]);
      s.match_available = 0;
    }
    s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
    if (flush === 4) {
      flush_block_only(s, true);
      if (s.strm.avail_out === 0) return BS_FINISH_STARTED;
      return BS_FINISH_DONE;
    }
    if (s.sym_next) {
      flush_block_only(s, false);
      if (s.strm.avail_out === 0) return BS_NEED_MORE;
    }
    return BS_BLOCK_DONE;
  };
  var Config = class {
    constructor(good_length, max_lazy, nice_length, max_chain, func) {
      this.good_length = good_length;
      this.max_lazy = max_lazy;
      this.nice_length = nice_length;
      this.max_chain = max_chain;
      this.func = func;
    }
  };
  var configuration_table = [
    new Config(0, 0, 0, 0, deflate_stored),
    new Config(4, 4, 8, 4, deflate_fast),
    new Config(4, 5, 16, 8, deflate_fast),
    new Config(4, 6, 32, 32, deflate_fast),
    new Config(4, 4, 16, 16, deflate_slow),
    new Config(8, 16, 32, 32, deflate_slow),
    new Config(8, 16, 128, 128, deflate_slow),
    new Config(8, 32, 128, 256, deflate_slow),
    new Config(32, 128, 258, 1024, deflate_slow),
    new Config(32, 258, 258, 4096, deflate_slow)
  ];
  var lbase = new Uint16Array([
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    13,
    15,
    17,
    19,
    23,
    27,
    31,
    35,
    43,
    51,
    59,
    67,
    83,
    99,
    115,
    131,
    163,
    195,
    227,
    258,
    0,
    0
  ]);
  var lext = new Uint8Array([
    16,
    16,
    16,
    16,
    16,
    16,
    16,
    16,
    17,
    17,
    17,
    17,
    18,
    18,
    18,
    18,
    19,
    19,
    19,
    19,
    20,
    20,
    20,
    20,
    21,
    21,
    21,
    21,
    16,
    199,
    75
  ]);
  var dbase = new Uint16Array([
    1,
    2,
    3,
    4,
    5,
    7,
    9,
    13,
    17,
    25,
    33,
    49,
    65,
    97,
    129,
    193,
    257,
    385,
    513,
    769,
    1025,
    1537,
    2049,
    3073,
    4097,
    6145,
    8193,
    12289,
    16385,
    24577,
    0,
    0
  ]);
  var dext = new Uint8Array([
    16,
    16,
    16,
    16,
    17,
    17,
    18,
    18,
    19,
    19,
    20,
    20,
    21,
    21,
    22,
    22,
    23,
    23,
    24,
    24,
    25,
    25,
    26,
    26,
    27,
    27,
    28,
    28,
    29,
    29,
    64,
    64
  ]);
  var defaultOptions = {
    chunkSize: 1024 * 64,
    windowBits: 15,
    raw: false,
    dictionary: /* @__PURE__ */ new Uint8Array(0)
  };

  // node_modules/@applemusic-like-lyrics/lyric/dist/amll-lyric.mjs
  var createLine = (line) => ({
    words: [],
    translatedLyric: "",
    romanLyric: "",
    isBG: false,
    isDuet: false,
    startTime: 0,
    endTime: 0,
    ...line
  });
  var createWord = (word) => ({
    startTime: 0,
    endTime: 0,
    word: "",
    ...word
  });
  var parseTimestampParts = (minStr, secStr, msStr = "") => parseInt(minStr, 10) * 6e4 + parseInt(secStr, 10) * 1e3 + parseInt(`${msStr}000`.slice(0, 3), 10);
  var MAX_LRC_TIMESTAMP = parseTimestampParts("999", "59", "999");
  var KEY_1 = new TextEncoder().encode("!@#)(*$%");
  var KEY_2 = new TextEncoder().encode("123ZXC!@");
  var KEY_3 = new TextEncoder().encode("!@#)(NHL");
  var S_BOXES = [
    [
      14,
      4,
      13,
      1,
      2,
      15,
      11,
      8,
      3,
      10,
      6,
      12,
      5,
      9,
      0,
      7,
      0,
      15,
      7,
      4,
      14,
      2,
      13,
      1,
      10,
      6,
      12,
      11,
      9,
      5,
      3,
      8,
      4,
      1,
      14,
      8,
      13,
      6,
      2,
      11,
      15,
      12,
      9,
      7,
      3,
      10,
      5,
      0,
      15,
      12,
      8,
      2,
      4,
      9,
      1,
      7,
      5,
      11,
      3,
      14,
      10,
      0,
      6,
      13
    ],
    [
      15,
      1,
      8,
      14,
      6,
      11,
      3,
      4,
      9,
      7,
      2,
      13,
      12,
      0,
      5,
      10,
      3,
      13,
      4,
      7,
      15,
      2,
      8,
      15,
      12,
      0,
      1,
      10,
      6,
      9,
      11,
      5,
      0,
      14,
      7,
      11,
      10,
      4,
      13,
      1,
      5,
      8,
      12,
      6,
      9,
      3,
      2,
      15,
      13,
      8,
      10,
      1,
      3,
      15,
      4,
      2,
      11,
      6,
      7,
      12,
      0,
      5,
      14,
      9
    ],
    [
      10,
      0,
      9,
      14,
      6,
      3,
      15,
      5,
      1,
      13,
      12,
      7,
      11,
      4,
      2,
      8,
      13,
      7,
      0,
      9,
      3,
      4,
      6,
      10,
      2,
      8,
      5,
      14,
      12,
      11,
      15,
      1,
      13,
      6,
      4,
      9,
      8,
      15,
      3,
      0,
      11,
      1,
      2,
      12,
      5,
      10,
      14,
      7,
      1,
      10,
      13,
      0,
      6,
      9,
      8,
      7,
      4,
      15,
      14,
      3,
      11,
      5,
      2,
      12
    ],
    [
      7,
      13,
      14,
      3,
      0,
      6,
      9,
      10,
      1,
      2,
      8,
      5,
      11,
      12,
      4,
      15,
      13,
      8,
      11,
      5,
      6,
      15,
      0,
      3,
      4,
      7,
      2,
      12,
      1,
      10,
      14,
      9,
      10,
      6,
      9,
      0,
      12,
      11,
      7,
      13,
      15,
      1,
      3,
      14,
      5,
      2,
      8,
      4,
      3,
      15,
      0,
      6,
      10,
      10,
      13,
      8,
      9,
      4,
      5,
      11,
      12,
      7,
      2,
      14
    ],
    [
      2,
      12,
      4,
      1,
      7,
      10,
      11,
      6,
      8,
      5,
      3,
      15,
      13,
      0,
      14,
      9,
      14,
      11,
      2,
      12,
      4,
      7,
      13,
      1,
      5,
      0,
      15,
      10,
      3,
      9,
      8,
      6,
      4,
      2,
      1,
      11,
      10,
      13,
      7,
      8,
      15,
      9,
      12,
      5,
      6,
      3,
      0,
      14,
      11,
      8,
      12,
      7,
      1,
      14,
      2,
      13,
      6,
      15,
      0,
      9,
      10,
      4,
      5,
      3
    ],
    [
      12,
      1,
      10,
      15,
      9,
      2,
      6,
      8,
      0,
      13,
      3,
      4,
      14,
      7,
      5,
      11,
      10,
      15,
      4,
      2,
      7,
      12,
      9,
      5,
      6,
      1,
      13,
      14,
      0,
      11,
      3,
      8,
      9,
      14,
      15,
      5,
      2,
      8,
      12,
      3,
      7,
      0,
      4,
      10,
      1,
      13,
      11,
      6,
      4,
      3,
      2,
      12,
      9,
      5,
      15,
      10,
      11,
      14,
      1,
      7,
      6,
      0,
      8,
      13
    ],
    [
      4,
      11,
      2,
      14,
      15,
      0,
      8,
      13,
      3,
      12,
      9,
      7,
      5,
      10,
      6,
      1,
      13,
      0,
      11,
      7,
      4,
      9,
      1,
      10,
      14,
      3,
      5,
      12,
      2,
      15,
      8,
      6,
      1,
      4,
      11,
      13,
      12,
      3,
      7,
      14,
      10,
      15,
      6,
      8,
      0,
      5,
      9,
      2,
      6,
      11,
      13,
      8,
      1,
      4,
      10,
      7,
      9,
      5,
      0,
      15,
      14,
      2,
      3,
      12
    ],
    [
      13,
      2,
      8,
      4,
      6,
      15,
      11,
      1,
      10,
      9,
      3,
      14,
      5,
      0,
      12,
      7,
      1,
      15,
      13,
      8,
      10,
      3,
      7,
      4,
      12,
      5,
      6,
      11,
      0,
      14,
      9,
      2,
      7,
      11,
      4,
      1,
      9,
      12,
      14,
      2,
      0,
      6,
      10,
      13,
      15,
      3,
      5,
      8,
      2,
      1,
      14,
      7,
      4,
      10,
      8,
      13,
      15,
      12,
      9,
      0,
      3,
      5,
      6,
      11
    ]
  ];
  var P_BOX = [
    16,
    7,
    20,
    21,
    29,
    12,
    28,
    17,
    1,
    15,
    23,
    26,
    5,
    18,
    31,
    10,
    2,
    8,
    24,
    14,
    32,
    27,
    3,
    9,
    19,
    13,
    30,
    6,
    22,
    11,
    4,
    25
  ];
  var E_BOX_TABLE = [
    32,
    1,
    2,
    3,
    4,
    5,
    4,
    5,
    6,
    7,
    8,
    9,
    8,
    9,
    10,
    11,
    12,
    13,
    12,
    13,
    14,
    15,
    16,
    17,
    16,
    17,
    18,
    19,
    20,
    21,
    20,
    21,
    22,
    23,
    24,
    25,
    24,
    25,
    26,
    27,
    28,
    29,
    28,
    29,
    30,
    31,
    32,
    1
  ];
  var KEY_RND_SHIFT = [
    1,
    1,
    2,
    2,
    2,
    2,
    2,
    2,
    1,
    2,
    2,
    2,
    2,
    2,
    2,
    1
  ];
  var KEY_PERM_C = [
    56,
    48,
    40,
    32,
    24,
    16,
    8,
    0,
    57,
    49,
    41,
    33,
    25,
    17,
    9,
    1,
    58,
    50,
    42,
    34,
    26,
    18,
    10,
    2,
    59,
    51,
    43,
    35
  ];
  var KEY_PERM_D = [
    62,
    54,
    46,
    38,
    30,
    22,
    14,
    6,
    61,
    53,
    45,
    37,
    29,
    21,
    13,
    5,
    60,
    52,
    44,
    36,
    28,
    20,
    12,
    4,
    27,
    19,
    11,
    3
  ];
  var KEY_COMPRESSION = [
    13,
    16,
    10,
    23,
    0,
    4,
    2,
    27,
    14,
    5,
    20,
    9,
    22,
    18,
    11,
    3,
    25,
    7,
    15,
    6,
    26,
    19,
    12,
    1,
    40,
    51,
    30,
    36,
    46,
    54,
    29,
    39,
    50,
    44,
    32,
    47,
    43,
    48,
    38,
    55,
    33,
    52,
    45,
    41,
    49,
    35,
    28,
    31
  ];
  function permuteFromKeyBytes(key, table) {
    let output = 0n;
    let currentBitMask = 1n << BigInt(table.length - 1);
    for (let i = 0; i < table.length; i++) {
      const pos = table[i];
      const wordIndex = pos >> 5;
      const bitInWord = pos & 31;
      const byteInWord = bitInWord >> 3;
      const bitInByte = bitInWord & 7;
      if (key[wordIndex * 4 + 3 - byteInWord] >> 7 - bitInByte & 1) output |= currentBitMask;
      currentBitMask >>= 1n;
    }
    return output;
  }
  function rotateLeft28Bit(value, amount) {
    const BITS_28_MASK = 4294967280n;
    const val = value & BITS_28_MASK;
    return (val << BigInt(amount) | val >> BigInt(28 - amount)) & BITS_28_MASK;
  }
  function keySchedule(key, mode) {
    const schedule = /* @__PURE__ */ new Int32Array(32);
    const c0 = permuteFromKeyBytes(key, KEY_PERM_C);
    const d0 = permuteFromKeyBytes(key, KEY_PERM_D);
    let c = c0 << 4n;
    let d = d0 << 4n;
    for (let i = 0; i < 16; i++) {
      const shift = KEY_RND_SHIFT[i];
      c = rotateLeft28Bit(c, shift);
      d = rotateLeft28Bit(d, shift);
      const toGen = mode === 1 ? 15 - i : i;
      let subkey48bit = 0n;
      for (let k = 0; k < KEY_COMPRESSION.length; k++) {
        const pos = KEY_COMPRESSION[k];
        if ((pos < 28 ? c >> BigInt(31 - pos) & 1n : d >> BigInt(31 - (pos - 27)) & 1n) === 1n) subkey48bit |= 1n << BigInt(47 - k);
      }
      const b5 = Number(subkey48bit >> 40n & 255n);
      const b4 = Number(subkey48bit >> 32n & 255n);
      const b3 = Number(subkey48bit >> 24n & 255n);
      const high24 = b5 << 16 | b4 << 8 | b3;
      const b2 = Number(subkey48bit >> 16n & 255n);
      const b1 = Number(subkey48bit >> 8n & 255n);
      const b0 = Number(subkey48bit & 255n);
      const low24 = b2 << 16 | b1 << 8 | b0;
      schedule[toGen * 2] = high24;
      schedule[toGen * 2 + 1] = low24;
    }
    return schedule;
  }
  var IP_RULE = [
    34,
    42,
    50,
    58,
    2,
    10,
    18,
    26,
    36,
    44,
    52,
    60,
    4,
    12,
    20,
    28,
    38,
    46,
    54,
    62,
    6,
    14,
    22,
    30,
    40,
    48,
    56,
    64,
    8,
    16,
    24,
    32,
    33,
    41,
    49,
    57,
    1,
    9,
    17,
    25,
    35,
    43,
    51,
    59,
    3,
    11,
    19,
    27,
    37,
    45,
    53,
    61,
    5,
    13,
    21,
    29,
    39,
    47,
    55,
    63,
    7,
    15,
    23,
    31
  ];
  var INV_IP_RULE = [
    37,
    5,
    45,
    13,
    53,
    21,
    61,
    29,
    38,
    6,
    46,
    14,
    54,
    22,
    62,
    30,
    39,
    7,
    47,
    15,
    55,
    23,
    63,
    31,
    40,
    8,
    48,
    16,
    56,
    24,
    64,
    32,
    33,
    1,
    41,
    9,
    49,
    17,
    57,
    25,
    34,
    2,
    42,
    10,
    50,
    18,
    58,
    26,
    35,
    3,
    43,
    11,
    51,
    19,
    59,
    27,
    36,
    4,
    44,
    12,
    52,
    20,
    60,
    28
  ];
  var IP_LEFT_TABLE = /* @__PURE__ */ new Int32Array(2048);
  var IP_RIGHT_TABLE = /* @__PURE__ */ new Int32Array(2048);
  var INV_IP_LEFT_TABLE = /* @__PURE__ */ new Int32Array(2048);
  var INV_IP_RIGHT_TABLE = /* @__PURE__ */ new Int32Array(2048);
  function generatePermutationTables() {
    const applyPermutation = (input, rule) => {
      let output = 0n;
      for (let i = 0; i < 64; i++) {
        const srcBit1Based = rule[i];
        if (input >> BigInt(64 - srcBit1Based) & 1n) output |= 1n << BigInt(63 - i);
      }
      return output;
    };
    for (let bytePos = 0; bytePos < 8; bytePos++) for (let byteVal = 0; byteVal < 256; byteVal++) {
      const permuted = applyPermutation(BigInt(byteVal) << BigInt(56 - bytePos * 8), IP_RULE);
      const idx = bytePos << 8 | byteVal;
      IP_LEFT_TABLE[idx] = Number(permuted >> 32n & 4294967295n);
      IP_RIGHT_TABLE[idx] = Number(permuted & 4294967295n);
    }
    for (let blockPos = 0; blockPos < 8; blockPos++) for (let blockVal = 0; blockVal < 256; blockVal++) {
      const permuted = applyPermutation(BigInt(blockVal) << BigInt(56 - blockPos * 8), INV_IP_RULE);
      const idx = blockPos << 8 | blockVal;
      INV_IP_LEFT_TABLE[idx] = Number(permuted >> 32n & 4294967295n);
      INV_IP_RIGHT_TABLE[idx] = Number(permuted & 4294967295n);
    }
  }
  generatePermutationTables();
  function calculateSboxIndex(a) {
    return a & 32 | (a & 31) >> 1 | (a & 1) << 4;
  }
  function applyQqPboxPermutation(input) {
    let output = 0;
    for (let i = 0; i < 32; i++) {
      const sourceBit1Based = P_BOX[i];
      const destBitMask = 1 << 31 - i;
      if ((input & 1 << 32 - sourceBit1Based) !== 0) output |= destBitMask;
    }
    return output;
  }
  var SP_TABLE = /* @__PURE__ */ new Int32Array(512);
  function generateSpTables() {
    for (let sBoxIdx = 0; sBoxIdx < 8; sBoxIdx++) for (let sBoxInput = 0; sBoxInput < 64; sBoxInput++) {
      const sBoxIndex = calculateSboxIndex(sBoxInput);
      const prePBoxVal = S_BOXES[sBoxIdx][sBoxIndex] << 28 - sBoxIdx * 4;
      SP_TABLE[sBoxIdx << 6 | sBoxInput] = applyQqPboxPermutation(prePBoxVal);
    }
  }
  generateSpTables();
  var EBOX_HIGH_TABLE = /* @__PURE__ */ new Int32Array(1024);
  var EBOX_LOW_TABLE = /* @__PURE__ */ new Int32Array(1024);
  function generateEBoxTables() {
    for (let chunkIdx = 0; chunkIdx < 4; chunkIdx++) {
      const shiftIn32 = (3 - chunkIdx) * 8;
      for (let byteVal = 0; byteVal < 256; byteVal++) {
        let high24 = 0;
        let low24 = 0;
        const input = byteVal << shiftIn32;
        for (let i = 0; i < 24; i++) if (input >>> 32 - E_BOX_TABLE[i] & 1) high24 |= 1 << 23 - i;
        for (let i = 24; i < 48; i++) if (input >>> 32 - E_BOX_TABLE[i] & 1) low24 |= 1 << 47 - i;
        const tableIdx = chunkIdx << 8 | byteVal;
        EBOX_HIGH_TABLE[tableIdx] = high24;
        EBOX_LOW_TABLE[tableIdx] = low24;
      }
    }
  }
  generateEBoxTables();
  function fFunction(state, keyHigh24, keyLow24) {
    const b0 = state >>> 24 & 255;
    const b1 = state >>> 16 & 255;
    const b2 = state >>> 8 & 255;
    const b3 = state & 255;
    const eboxHigh24 = EBOX_HIGH_TABLE[b0] | EBOX_HIGH_TABLE[256 | b1] | EBOX_HIGH_TABLE[512 | b2] | EBOX_HIGH_TABLE[768 | b3];
    const eboxLow24 = EBOX_LOW_TABLE[b0] | EBOX_LOW_TABLE[256 | b1] | EBOX_LOW_TABLE[512 | b2] | EBOX_LOW_TABLE[768 | b3];
    const xorHigh24 = eboxHigh24 ^ keyHigh24;
    const xorLow24 = eboxLow24 ^ keyLow24;
    return SP_TABLE[xorHigh24 >>> 18 & 63] | SP_TABLE[64 | xorHigh24 >>> 12 & 63] | SP_TABLE[128 | xorHigh24 >>> 6 & 63] | SP_TABLE[192 | xorHigh24 & 63] | SP_TABLE[256 | xorLow24 >>> 18 & 63] | SP_TABLE[320 | xorLow24 >>> 12 & 63] | SP_TABLE[384 | xorLow24 >>> 6 & 63] | SP_TABLE[448 | xorLow24 & 63];
  }
  function desCrypt(input, output, keySchedule2) {
    let left = 0;
    let right = 0;
    for (let i = 0; i < 8; i++) {
      const idx = i << 8 | input[i];
      left |= IP_LEFT_TABLE[idx];
      right |= IP_RIGHT_TABLE[idx];
    }
    for (let i = 0; i < 15; i++) {
      const temp = right;
      right = (left ^ fFunction(right, keySchedule2[i * 2], keySchedule2[i * 2 + 1])) >>> 0;
      left = temp;
    }
    left = (left ^ fFunction(right, keySchedule2[30], keySchedule2[31])) >>> 0;
    let outLeft = 0;
    let outRight = 0;
    for (let i = 0; i < 4; i++) {
      const idxL = i << 8 | left >>> 24 - i * 8 & 255;
      outLeft |= INV_IP_LEFT_TABLE[idxL];
      outRight |= INV_IP_RIGHT_TABLE[idxL];
      const idxR = i + 4 << 8 | right >>> 24 - i * 8 & 255;
      outLeft |= INV_IP_LEFT_TABLE[idxR];
      outRight |= INV_IP_RIGHT_TABLE[idxR];
    }
    output[0] = outLeft >>> 24 & 255;
    output[1] = outLeft >>> 16 & 255;
    output[2] = outLeft >>> 8 & 255;
    output[3] = outLeft & 255;
    output[4] = outRight >>> 24 & 255;
    output[5] = outRight >>> 16 & 255;
    output[6] = outRight >>> 8 & 255;
    output[7] = outRight & 255;
  }
  var QqMusicCodec = class {
    encryptSchedule;
    decryptSchedule;
    constructor() {
      this.decryptSchedule = [
        keySchedule(KEY_3, 1),
        keySchedule(KEY_2, 0),
        keySchedule(KEY_1, 1)
      ];
      this.encryptSchedule = [
        keySchedule(KEY_1, 0),
        keySchedule(KEY_2, 1),
        keySchedule(KEY_3, 0)
      ];
    }
    /**
    * 解密一个8字节的数据块。
    */
    decryptBlock(input, output) {
      const temp1 = /* @__PURE__ */ new Uint8Array(8);
      const temp2 = /* @__PURE__ */ new Uint8Array(8);
      desCrypt(input, temp1, this.decryptSchedule[0]);
      desCrypt(temp1, temp2, this.decryptSchedule[1]);
      desCrypt(temp2, output, this.decryptSchedule[2]);
    }
    /**
    * 加密一个8字节的数据块。
    */
    encryptBlock(input, output) {
      const temp1 = /* @__PURE__ */ new Uint8Array(8);
      const temp2 = /* @__PURE__ */ new Uint8Array(8);
      desCrypt(input, temp1, this.encryptSchedule[0]);
      desCrypt(temp1, temp2, this.encryptSchedule[1]);
      desCrypt(temp2, output, this.encryptSchedule[2]);
    }
  };
  var CODEC = new QqMusicCodec();
  function joinWords(words) {
    return words.map((word) => word.word).join("");
  }
  function isWordSyncLyric(words, startTime) {
    if (words.length === 0) return false;
    if (words.length > 1) return true;
    return words[0].startTime !== startTime;
  }
  var BG_PAREN_BEGIN = /^[(（]/;
  var BG_PAREN_END = /[）)]$/;
  function isBackgroundVocalText(text) {
    return text.length > 2 && BG_PAREN_BEGIN.test(text) && BG_PAREN_END.test(text);
  }
  function trimBackgroundVocalParentheses(words) {
    if (words.length === 0) return;
    words[0].word = words[0].word.slice(1);
    const lastWord = words[words.length - 1];
    lastWord.word = lastWord.word.slice(0, -1);
  }
  var LRC_METADATA_REGEX = /^\[\s*(?<key>[a-zA-Z]+)\s*:\s*(?<value>.*?)\s*\]$/;
  function parseLrcMetadataLine(line) {
    const match = line.match(LRC_METADATA_REGEX);
    if (!match?.groups) return null;
    const key = match.groups.key.toLowerCase();
    const value = match.groups.value.trim();
    if (!value) return null;
    return [[key, [value]]];
  }
  function mergeMetadata(target, source) {
    for (const [key, values] of source) {
      const existing = target.find(([targetKey]) => targetKey === key);
      if (!existing) {
        target.push([key, [...values]]);
        continue;
      }
      for (const value of values) if (!existing[1].includes(value)) existing[1].push(value);
    }
  }
  var LRC_MODE_FEATURES = {
    plain: {
      wordLevel: false,
      inlineAuxiliary: true
    },
    enhanced: {
      wordLevel: true,
      inlineAuxiliary: false
    },
    spl: {
      wordLevel: true,
      inlineAuxiliary: false
    }
  };
  var COMMENT_PREFIXES = ["#", "//"];
  var LrcParser = class LrcParser2 {
    mode;
    /**
    * 匹配行内所有的逐字时间戳
    *
    * 例如 `<05:21.22>` 或 `[05:23.22]`，`[00:13]` 这样省略毫秒段的写法同样算数，省略时视作 `0`。
    * 秒与毫秒之间本应使用半角句号，这里也接受半角冒号，以兼容不规范的既有歌词文件
    */
    static WORD_TIMESTAMP_REGEX = /(?:\[|<)(?<min>\d{1,3}):(?<sec>\d{1,2})(?:[:.](?<ms>\d{1,6}))?(?:\]|>)/g;
    constructor(options) {
      this.mode = options?.mode ?? "spl";
    }
    /**
    * 解析 LRC 家族歌词
    * @param text 歌词文本
    * @returns 解析结果
    */
    parse(text) {
      const metadata = [];
      const allParsedLines = [];
      const state = {
        lastMainLines: [],
        mainLinesByStartTime: /* @__PURE__ */ new Map(),
        translations: /* @__PURE__ */ new Map()
      };
      for (const rawLine of text.split(/\r?\n/)) {
        const trimmedLine = rawLine.trim();
        if (!trimmedLine) continue;
        if (COMMENT_PREFIXES.some((prefix) => trimmedLine.startsWith(prefix))) continue;
        const parsedMeta = parseLrcMetadataLine(trimmedLine);
        if (parsedMeta) {
          mergeMetadata(metadata, parsedMeta);
          continue;
        }
        const tokens = this.tokenizeLine(trimmedLine);
        if (tokens.every((t) => t.type === "text")) {
          this.appendTranslation(trimmedLine, [], state);
          continue;
        }
        const features = this.getLineFeatures(tokens);
        if (features.text.trim() === "") {
          this.appendExplicitEndTime(tokens, state.lastMainLines);
          continue;
        }
        const newLines = features.isWordSync ? this.parseWordSyncLine(tokens, features, state) : this.parsePlainLines(tokens, features, state);
        if (newLines.length > 0) {
          this.applyBackgroundVocal(newLines, features.isBG);
          allParsedLines.push(...newLines);
          state.lastMainLines = newLines;
          for (const line of newLines) if (!state.mainLinesByStartTime.has(line.startTime)) state.mainLinesByStartTime.set(line.startTime, line);
        }
      }
      return {
        metadata,
        lines: this.expandTranslations(this.finalizeLyricLines(allParsedLines), state.translations)
      };
    }
    /**
    * 语法分析器
    */
    tokenizeLine(line) {
      const tokens = [];
      let lastIndex = 0;
      for (const match of line.matchAll(LrcParser2.WORD_TIMESTAMP_REGEX)) {
        if (!match.groups) continue;
        const matchIndex = match.index ?? 0;
        const textBefore = line.substring(lastIndex, matchIndex);
        if (textBefore) tokens.push({
          type: "text",
          val: textBefore
        });
        const time = parseTimestampParts(match.groups.min, match.groups.sec, match.groups.ms);
        tokens.push({
          type: "time",
          val: time
        });
        lastIndex = matchIndex + match[0].length;
      }
      const textAfter = line.substring(lastIndex);
      if (textAfter) tokens.push({
        type: "text",
        val: textAfter
      });
      return tokens;
    }
    getLineFeatures(tokens) {
      const firstTextIndex = tokens.findIndex((t) => t.type === "text");
      let isWordSync = false;
      if (firstTextIndex > 0) {
        for (let i = firstTextIndex + 1; i < tokens.length; i++) if (tokens[i].type === "time") {
          isWordSync = true;
          break;
        }
      }
      const text = tokens.filter((t) => t.type === "text").map((t) => t.val).join("");
      return {
        firstTextIndex,
        isWordSync,
        isBG: isBackgroundVocalText(text),
        text
      };
    }
    /**
    * 把整行被圆括号包裹的歌词行标记为背景人声，并去掉最外层的括号
    *
    * 与 YRC、QRC 的做法一致，只按整行是否被括号包裹判断。
    * 多个背景人声行各自独立处理，不做归并或配对
    * @param lines 已解析出来的歌词行
    * @param isBG 该行是否为背景人声行
    */
    applyBackgroundVocal(lines, isBG) {
      if (!isBG) return;
      for (const line of lines) {
        line.isBG = true;
        trimBackgroundVocalParentheses(line.words);
      }
    }
    /**
    * 尝试将一段文本记录为已出现过的某（组）歌词行的翻译
    *
    * 时间信息必须一致才会认为是翻译，否则视为独立的歌词行
    * @returns 是否成功记录为翻译
    */
    appendTranslation(text, baseTimes, state) {
      if (text.trim() === "") return false;
      const targets = baseTimes.length === 0 ? state.lastMainLines : this.matchLinesByTime(baseTimes, state.mainLinesByStartTime);
      if (!targets || targets.length === 0) return false;
      for (const line of targets) {
        const texts = state.translations.get(line);
        if (texts) texts.push(text);
        else state.translations.set(line, [text]);
      }
      return true;
    }
    /**
    * 按时间戳找出与之对应的歌词行
    *
    * 翻译行可以不紧挨着主歌词行，所以在全部已出现的主歌词行里按开始时间查找。
    * 重复行写法的翻译需要每个时间戳都能找到宿主，只要有一个落空就不算翻译
    * @returns 对应的歌词行，时间信息不一致时为 `null`
    */
    matchLinesByTime(baseTimes, mainLinesByStartTime) {
      const targets = [];
      for (const baseTime of baseTimes) {
        const line = mainLinesByStartTime.get(baseTime);
        if (!line) return null;
        targets.push(line);
      }
      return targets;
    }
    /**
    * 将一行只有时间戳的歌词行作为上一（组）歌词行的显式结束时间
    *
    * 与行内写法 `文本[结束时间]` 一致，取该行最后一个时间戳作为结束时间。
    * 上一（组）歌词行不存在、已经有结束时间，或该时间戳不晚于其开始时间时，整行被忽略
    *
    * 重复行写法（`[t1][t2]文本`）会产生多条内容相同的歌词行，
    * 此时这个结束时间应该归属哪一条存在语义模糊：
    * 给最早的一条会让组内各行的结束时间不一致，给所有行又会造成时间区间相互重叠，
    * 格式本身没有说明哪种解读正确。这里选择只标记最后一条（即时间上最近一次出现）的行，
    * 组内其余行仍交给后续的推导逻辑决定结束时间
    */
    appendExplicitEndTime(tokens, lastMainLines) {
      const lastTimeToken = tokens.findLast((token) => token.type === "time");
      const lastLine = lastMainLines[lastMainLines.length - 1];
      if (!lastTimeToken || !lastLine) return;
      const endTime = lastTimeToken.val;
      if (lastLine.endTime !== -1 || endTime <= lastLine.startTime) return;
      lastLine.endTime = endTime;
    }
    parsePlainLines(tokens, features, state) {
      const baseTimes = [];
      const endIndex = features.firstTextIndex !== -1 ? features.firstTextIndex : tokens.length;
      for (let i = 0; i < endIndex; i++) {
        const token = tokens[i];
        if (token.type === "time" && !baseTimes.includes(token.val)) baseTimes.push(token.val);
      }
      if (!features.isBG && this.appendTranslation(features.text, baseTimes, state)) return [];
      return baseTimes.map((baseTime) => createLine({
        startTime: baseTime,
        endTime: -1,
        words: [createWord({
          word: features.text,
          startTime: baseTime,
          endTime: -1
        })]
      }));
    }
    parseWordSyncLine(tokens, features, state) {
      const firstToken = tokens[0];
      const delayToken = tokens[features.firstTextIndex - 1];
      if (firstToken?.type !== "time" || delayToken?.type !== "time") return [];
      const baseTime = firstToken.val;
      if (!features.isBG && this.appendTranslation(features.text, [baseTime], state)) return [];
      const syllableStartTimeInitial = delayToken.val;
      let explicitEnd;
      const syllables = [];
      let currentText = "";
      let syllableStartTime = syllableStartTimeInitial;
      const pushSyllable = (text, start, end) => {
        syllables.push(createWord({
          word: text,
          startTime: start,
          endTime: end
        }));
      };
      for (let i = features.firstTextIndex; i < tokens.length; i++) {
        const tok = tokens[i];
        if (tok.type === "text") currentText += tok.val;
        else if (tok.type === "time") {
          const nextTime = tok.val;
          if (currentText !== "") {
            pushSyllable(currentText, syllableStartTime, nextTime);
            currentText = "";
          }
          syllableStartTime = nextTime;
          if (i === tokens.length - 1) explicitEnd = nextTime;
        }
      }
      if (currentText !== "") pushSyllable(currentText, syllableStartTime, -1);
      return [createLine({
        startTime: baseTime,
        endTime: explicitEnd ?? -1,
        words: isWordSyncLyric(syllables, baseTime) ? syllables : [createWord({
          word: features.text,
          startTime: baseTime,
          endTime: -1
        })]
      })];
    }
    finalizeLyricLines(allParsedLines) {
      allParsedLines.sort((a, b) => a.startTime - b.startTime);
      this.resolveEndTimes(allParsedLines);
      if (!LRC_MODE_FEATURES[this.mode].wordLevel) this.stripWordTimings(allParsedLines);
      return allParsedLines;
    }
    /**
    * 决定所有尚未推导的时间，逐行歌词取下一行的开始时间，逐字歌词还会收尾最后一个音节
    */
    resolveEndTimes(allParsedLines) {
      for (let i = 0; i < allParsedLines.length; i++) {
        const line = allParsedLines[i];
        const isLastLine = i === allParsedLines.length - 1;
        if (line.endTime === -1) {
          if (isLastLine && !isWordSyncLyric(line.words, line.startTime)) line.endTime = MAX_LRC_TIMESTAMP;
          else if (!isLastLine) line.endTime = allParsedLines[i + 1].startTime;
        }
        const words = line.words;
        if (words.length > 0) for (let j = 0; j < words.length; j++) {
          const word = words[j];
          if (word.endTime !== -1) continue;
          if (j + 1 < words.length) word.endTime = words[j + 1].startTime;
          else if (isLastLine && line.endTime === -1) {
            word.endTime = word.startTime + 1e3;
            line.endTime = word.endTime;
          } else word.endTime = line.endTime;
        }
      }
    }
    /**
    * 普通 LRC 模式丢弃逐字时间戳，只留下覆盖整行的单个音节
    */
    stripWordTimings(allParsedLines) {
      for (const line of allParsedLines) {
        if (line.words.length <= 1) continue;
        line.words = [createWord({
          word: joinWords(line.words),
          startTime: line.startTime,
          endTime: line.endTime
        })];
      }
    }
    /**
    * 将翻译展开成与主歌词行同时开始、同时结束的独立歌词行
    */
    expandTranslations(lines, translations) {
      if (translations.size === 0) return lines;
      const result = [];
      for (const line of lines) {
        result.push(line);
        for (const text of translations.get(line) ?? []) result.push(createLine({
          startTime: line.startTime,
          endTime: line.endTime,
          words: [createWord({
            word: text,
            startTime: line.startTime,
            endTime: line.endTime
          })]
        }));
      }
      return result;
    }
  };
  function parseLrcLike(text, options) {
    return new LrcParser(options).parse(text);
  }
  function parseLrc(lrc) {
    return parseLrcLike(lrc).lines;
  }
  var beginParenPattern = /^[（(]/;
  var endParenPattern = /[）)]$/;
  function checkIsBG(words) {
    return words.length > 0 && beginParenPattern.test(words[0].word) && endParenPattern.test(words[words.length - 1].word);
  }
  function trimBGParentheses(words) {
    words[0].word = words[0].word.slice(1);
    words[words.length - 1].word = words[words.length - 1].word.slice(0, -1);
  }
  function parseYrc(yrc) {
    const wordPattern = /^(.*?)\((\d+),(\d+),0\)/;
    const linePattern = /^\[(\d+),(\d+)\]/;
    return yrc.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0).map((lineStr) => {
      const lineMatch = lineStr.match(linePattern);
      if (!lineMatch) return null;
      const [linePrefix, lineStartStr, lineDurStr] = lineMatch;
      const lineStart = Number(lineStartStr);
      const lineDuration = Number(lineDurStr);
      const words = [];
      let lineContent = lineStr.slice(linePrefix.length).trim();
      if (!lineContent) return null;
      let lastStart = -1;
      let lastEnd = -1;
      while (true) {
        const wordMatch = lineContent.match(wordPattern);
        if (!wordMatch) break;
        const [fullMatch, lastText, wordStartStr, wordDurStr] = wordMatch;
        if (lastText && lastStart !== -1) words.push(createWord({
          word: lastText,
          startTime: lastStart,
          endTime: lastEnd
        }));
        const wordStart = Number(wordStartStr);
        const wordEnd = wordStart + Number(wordDurStr);
        [lastStart, lastEnd] = [wordStart, wordEnd];
        lineContent = lineContent.slice(fullMatch.length);
      }
      if (lastStart !== -1 && lineContent) words.push(createWord({
        word: lineContent,
        startTime: lastStart,
        endTime: lastEnd
      }));
      const isBG = checkIsBG(words);
      if (isBG) trimBGParentheses(words);
      return createLine({
        startTime: lineStart,
        endTime: lineStart + lineDuration,
        words,
        isBG
      });
    }).filter((line) => line !== null);
  }

  // src/lyrics.js
  var LYRIC_PATH = "/api/song/lyric";
  var NET_EASE = "https://music.163.com";
  async function readBody(response) {
    if (response == null) return "";
    if (typeof response === "string") return response;
    if (typeof response.text === "function") return response.text();
    if (typeof response.json === "function") return JSON.stringify(await response.json());
    if (typeof response.body === "string") return response.body;
    return String(response);
  }
  function nativeFetch() {
    const bridge = window.betterncm && window.betterncm.betterncmFetch;
    return typeof bridge === "function" ? bridge : null;
  }
  function looksLikeJson(text) {
    const trimmed = String(text || "").trim();
    return trimmed.charAt(0) === "{";
  }
  var ROUTE_TIMEOUT = 6e3;
  function withTimeout2(promise, ms, label) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(label + " timed out after " + ms + "ms")), ms);
      promise.then(
        (value) => {
          clearTimeout(timer);
          resolve(value);
        },
        (error) => {
          clearTimeout(timer);
          reject(error);
        }
      );
    });
  }
  function fetchWithTimeout(url) {
    const options = { credentials: "include" };
    if (typeof AbortController !== "function") return fetch(url, options);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ROUTE_TIMEOUT);
    return fetch(url, { ...options, signal: controller.signal }).then(
      (response) => {
        clearTimeout(timer);
        return response;
      },
      (error) => {
        clearTimeout(timer);
        throw error;
      }
    );
  }
  function xhrText(url, ms) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      let settled = false;
      const finish = (run) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        run();
      };
      const timer = setTimeout(() => {
        finish(() => {
          try {
            xhr.abort();
          } catch (error) {
          }
          reject(new Error("xhr timed out after " + ms + "ms"));
        });
      }, ms);
      xhr.open("GET", url, true);
      xhr.withCredentials = true;
      xhr.onload = () => finish(() => resolve(String(xhr.responseText || "")));
      xhr.onerror = () => finish(() => reject(new Error("xhr network error")));
      try {
        xhr.send();
      } catch (error) {
        finish(() => reject(error));
      }
    });
  }
  async function request(query, trace) {
    const attempts = [
      ["xhr", () => xhrText(NET_EASE + query, ROUTE_TIMEOUT)],
      // Kept as a fallback: other builds may not need the XHR detour.
      ["fetch-absolute", () => fetchWithTimeout(NET_EASE + query)]
    ];
    const bridge = nativeFetch();
    if (bridge) {
      attempts.push(["bridge-relative", () => bridge(query)]);
      attempts.push(["bridge-absolute", () => bridge(NET_EASE + query)]);
    }
    for (const [label, run] of attempts) {
      try {
        const text = await withTimeout2(Promise.resolve(run()).then(readBody), ROUTE_TIMEOUT, label);
        if (trace) trace(label, `${text.length} bytes`);
        if (looksLikeJson(text)) return text;
      } catch (error) {
        if (trace) trace(label, "threw " + (error && error.message || error));
      }
    }
    throw new Error("no lyric route returned json");
  }
  function parseJson(text) {
    const trimmed = String(text || "").trim();
    const start = trimmed.indexOf("{");
    if (start < 0) throw new Error("lyric response is not json");
    return JSON.parse(trimmed.slice(start));
  }
  function attachTrack(lines, extra, field) {
    if (!extra || !extra.length) return lines;
    const byTime = /* @__PURE__ */ new Map();
    for (const line of extra) {
      const text = line.words.map((word) => word.word).join("").trim();
      if (text) byTime.set(Math.round(line.startTime), text);
    }
    if (!byTime.size) return lines;
    for (const line of lines) {
      const match = byTime.get(Math.round(line.startTime));
      if (match) line[field] = match;
    }
    return lines;
  }
  function parseWordByWord(yrc) {
    if (!yrc) return [];
    try {
      return parseYrc(yrc);
    } catch (error) {
      return [];
    }
  }
  async function fetchLyrics(songId, trace) {
    const query = `${LYRIC_PATH}?id=${encodeURIComponent(songId)}&lv=-1&kv=-1&tv=-1&yv=-1&rv=-1`;
    const payload = parseJson(await request(query, trace));
    const translation = payload.tlyric && payload.tlyric.lyric ? parseLrc(payload.tlyric.lyric) : null;
    const romanization = payload.romalrc && payload.romalrc.lyric ? parseLrc(payload.romalrc.lyric) : null;
    const wordByWord = parseWordByWord(payload.yrc && payload.yrc.lyric);
    if (wordByWord.length) {
      attachTrack(wordByWord, translation, "translatedLyric");
      attachTrack(wordByWord, romanization, "romanLyric");
      return {
        lines: wordByWord,
        source: "yrc",
        hasTranslation: Boolean(translation),
        hasRoman: Boolean(romanization)
      };
    }
    const plain = payload.lrc && payload.lrc.lyric ? parseLrc(payload.lrc.lyric) : [];
    attachTrack(plain, translation, "translatedLyric");
    attachTrack(plain, romanization, "romanLyric");
    return {
      lines: plain,
      source: "lrc",
      hasTranslation: Boolean(translation),
      hasRoman: Boolean(romanization)
    };
  }

  // src/ui.js
  var SIZE_PRESET = {
    small: "small",
    medium: "medium",
    large: "large",
    huge: "huge"
  };
  var REPEAT_MODE = { none: "off", one: "one", all: "all" };
  var CSS_ID = "amll-player-style";
  var CLOSED_FPS = 5;
  var backgroundFps = 60;
  var backgroundScale = 1;
  function lineStartTime(line, bgLine, fallback) {
    for (const node of [line, bgLine]) {
      if (!node) continue;
      let data = node;
      if (typeof node.getLine === "function") {
        try {
          data = node.getLine();
        } catch (error) {
          data = null;
        }
      }
      if (data && typeof data.startTime === "number") return data.startTime;
    }
    return typeof fallback === "number" ? fallback : void 0;
  }
  function createUiBridge(options) {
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
    function report3(payload) {
      if (typeof onDiagnostic === "function") onDiagnostic(payload);
    }
    function injectCss(sheets) {
      if (cssInjected || !sheets || !sheets.length) return;
      cssInjected = true;
      const style = document.createElement("style");
      style.id = CSS_ID;
      style.textContent = sheets.join("\n");
      (document.head || document.documentElement).appendChild(style);
    }
    let stage = null;
    function mount(host, bundle) {
      if (mounted) return true;
      stage = host;
      if (!bundle || typeof bundle.mount !== "function") return false;
      api = bundle;
      injectCss(api.css);
      api.mount(host);
      api.set({ isLyricPageOpenedAtom: true, hideLyricViewAtom: false });
      api.on("onClickControlThumbAtom", () => onClose && onClose());
      api.on("onRequestOpenMenuAtom", () => onOpenSettings && onOpenSettings());
      api.on("onPlayOrResumeAtom", () => onPlayOrPause && onPlayOrPause());
      api.on("onRequestNextSongAtom", () => onNext && onNext());
      api.on("onRequestPrevSongAtom", () => onPrevious && onPrevious());
      api.on("onSeekPositionAtom", (position) => onSeek && onSeek(position));
      api.on("onLyricLineClickAtom", (event) => {
        const time = lineStartTime(event && event.line, event && event.bgLine, event && event.time);
        report3({ event: "lyric-click", index: event && event.lineIndex, time });
        if (typeof time === "number" && onSeek) onSeek(time);
      });
      api.on("onToggleShuffleAtom", () => onToggleShuffle && onToggleShuffle());
      api.on("onCycleRepeatModeAtom", () => onCycleRepeat && onCycleRepeat());
      api.on("onChangeVolumeAtom", (volume) => onVolume && onVolume(volume));
      mounted = true;
      report3({ event: "ui-mounted" });
      return true;
    }
    function set(updates) {
      if (!api) return;
      api.set(updates);
    }
    function applySettings(values) {
      if (!api) return;
      backgroundFps = Number(values.bgFps) || 60;
      backgroundScale = Number(values.bgScale) || 1;
      const next = {
        lyricSizePresetAtom: SIZE_PRESET[values.size] || SIZE_PRESET.medium,
        enableLyricLineBlurEffectAtom: values.blur !== "off",
        enableLyricLineScaleEffectAtom: values.scale !== "off",
        enableLyricLineSpringAnimationAtom: values.spring !== "off",
        enableLyricTranslationLineAtom: values.translation !== "off",
        enableLyricRomanLineAtom: values.roman !== "off",
        lyricWordFadeWidthAtom: Number(values.wordFade) || 0,
        showMusicNameAtom: values.showName !== "off",
        showMusicArtistsAtom: values.showArtist !== "off",
        showMusicAlbumAtom: values.showAlbum === "on",
        showVolumeControlAtom: values.showVolume !== "off",
        showBottomControlAtom: values.showControls !== "off",
        lyricFontWeightAtom: Number(values.weight) || 600,
        lyricLetterSpacingAtom: Number(values.spacing) || 0,
        // Same four atoms AMLL Player's background page drives, same defaults.
        lyricBackgroundRendererAtom: { renderer: values.background || "mesh" },
        lyricBackgroundFPSAtom: backgroundFps,
        lyricBackgroundRenderScaleAtom: backgroundScale,
        lyricBackgroundStaticModeAtom: values.bgStatic === "on"
      };
      set(next);
    }
    function setSong(song) {
      if (!song) {
        set({
          musicIdAtom: "",
          musicNameAtom: "\u6CA1\u6709\u6B63\u5728\u64AD\u653E\u7684\u6B4C\u66F2",
          musicArtistsAtom: [{ name: "", id: "" }],
          musicAlbumNameAtom: "",
          musicCoverAtom: "",
          musicDurationAtom: 0,
          musicLyricLinesAtom: [],
          cssBackgroundPropertyAtom: "#111111"
        });
        return;
      }
      const cover = song.cover ? song.cover.replace(/^http:/, "https:") : "";
      set({
        musicIdAtom: String(song.id || ""),
        musicNameAtom: song.name || "",
        musicArtistsAtom: [{ name: song.artists || "", id: "unknown" }],
        musicAlbumNameAtom: song.album || "",
        musicCoverAtom: cover,
        musicDurationAtom: song.durationMs || 0,
        cssBackgroundPropertyAtom: cover ? "linear-gradient(rgba(0, 0, 0, .84), rgba(0, 0, 0, .92)), url('" + cover + "') center / cover no-repeat" : "#111111"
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
        if (!api || typeof api.dispose !== "function") return;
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
        stage.classList.toggle("amll-switching", Boolean(active));
        const column = stage.querySelector('[class*="_lyric"]');
        if (!column) {
          report3({ event: "switch", step: "missing" });
          return;
        }
        report3({ event: "switch", step: active ? "begin" : "end", column: String(column.className).slice(0, 40) });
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
          repeatModeAtom: REPEAT_MODE[mode && mode.repeat] || "off"
        });
      },
      setVolume(volume) {
        const level = Number(volume);
        if (!isNaN(level)) set({ musicVolumeAtom: Math.min(1, Math.max(0, level)) });
      },
      /** The page's queue button toggled; wire it to the panel. */
      onPlaylistChange(handler) {
        if (api && typeof api.onPlaylistChange === "function") api.onPlaylistChange(handler);
      },
      setPlaylistOpened(value) {
        if (api && typeof api.setPlaylistOpened === "function") api.setPlaylistOpened(value);
      },
      get ready() {
        return mounted;
      }
    };
  }

  // src/queue.js
  var cachedStore = null;
  function fiberRoots() {
    const roots = [];
    const nodes = document.querySelectorAll("body *");
    for (let index = 0; index < nodes.length; index += 1) {
      const node = nodes[index];
      const key = Object.keys(node).filter((name) => /^__reactContainer/.test(name))[0];
      if (key) roots.push(node[key]);
    }
    return roots;
  }
  function isStore(value) {
    return Boolean(value) && typeof value.getState === "function" && typeof value.dispatch === "function";
  }
  function findStore() {
    for (const root of fiberRoots()) {
      const stack = [root];
      let visited = 0;
      while (stack.length && visited < 6e4) {
        const fiber = stack.pop();
        visited += 1;
        const props = fiber && fiber.memoizedProps;
        if (props) {
          const candidate = props.value || props.store;
          if (isStore(candidate)) return candidate;
        }
        if (fiber.child) stack.push(fiber.child);
        if (fiber.sibling) stack.push(fiber.sibling);
      }
    }
    return null;
  }
  function getStore() {
    if (cachedStore) {
      try {
        cachedStore.getState();
        return cachedStore;
      } catch (error) {
        cachedStore = null;
      }
    }
    cachedStore = findStore();
    return cachedStore;
  }
  function artistsOf(track) {
    const list = track.artists || track.ar || [];
    if (!Array.isArray(list)) return String(track.artist || "");
    return list.map((artist) => artist && (artist.name || artist.nickname) || "").filter(Boolean).join(" / ");
  }
  function coverOf(track) {
    const album = track.album || track.al || {};
    return album.picUrl || album.blurPicUrl || track.picUrl || track.cover || "";
  }
  function normalize(entry) {
    const track = entry && entry.track || entry || {};
    return {
      id: track.id,
      name: track.name || "",
      artist: artistsOf(track),
      album: track.album && track.album.name || "",
      duration: track.duration || track.dt || 0,
      cover: coverOf(track),
      entry
    };
  }
  function getQueue() {
    const store = getStore();
    if (!store) return [];
    let list;
    try {
      list = store.getState().playingList;
    } catch (error) {
      return [];
    }
    const entries = list && (list.curPlayingList || list.playingList);
    if (!Array.isArray(entries)) return [];
    return entries.map(normalize);
  }
  function getCurrentIndex(currentId) {
    const store = getStore();
    if (!store) return -1;
    let state;
    try {
      state = store.getState();
    } catch (error) {
      return -1;
    }
    const id = currentId || state.playing && state.playing.curPlaying && state.playing.curPlaying.id;
    if (!id) return -1;
    const entries = state.playingList && state.playingList.curPlayingList || [];
    return entries.findIndex((entry) => {
      const track = entry && entry.track || entry || {};
      return String(track.id) === String(id);
    });
  }
  var lastError = null;
  function playQueueItem(index) {
    const store = getStore();
    if (!store) return false;
    let entries;
    try {
      entries = store.getState().playingList.curPlayingList;
    } catch (error) {
      return false;
    }
    const item = entries && entries[index];
    if (!item) return false;
    try {
      store.dispatch({
        type: "playing/playOneTrackInPlayingList",
        payload: { item, flag: 0, switchType: "call", triggerScene: "playingList" }
      });
    } catch (error) {
      lastError = String(error && error.message || error);
      return false;
    }
    return true;
  }
  function subscribe(listener) {
    const store = getStore();
    if (!store) return () => {
    };
    try {
      return store.subscribe(listener);
    } catch (error) {
      return () => {
      };
    }
  }

  // src/playlist.js
  function formatDuration(ms) {
    const total = Math.max(0, Math.round((ms || 0) / 1e3));
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return minutes + ":" + String(seconds).padStart(2, "0");
  }
  function createPlaylist(options) {
    const { onDiagnostic, onClose } = options || {};
    const root = document.createElement("div");
    root.className = "amll-playlist";
    root.id = "amll-playlist-panel";
    const head = document.createElement("div");
    head.className = "amll-playlist-head";
    const heading = document.createElement("div");
    heading.className = "amll-playlist-heading";
    const title = document.createElement("span");
    title.className = "amll-playlist-title";
    title.textContent = "\u64AD\u653E\u5217\u8868";
    const count = document.createElement("span");
    count.className = "amll-playlist-count";
    heading.appendChild(title);
    heading.appendChild(count);
    const close = document.createElement("button");
    close.type = "button";
    close.className = "amll-playlist-close";
    close.setAttribute("aria-label", "\u5173\u95ED\u64AD\u653E\u5217\u8868");
    close.textContent = "\xD7";
    close.addEventListener("click", () => {
      setOpen(false, "close-button");
      if (onClose) onClose();
    });
    head.appendChild(heading);
    head.appendChild(close);
    const body = document.createElement("div");
    body.className = "amll-playlist-body";
    root.appendChild(head);
    root.appendChild(body);
    let opened = false;
    let rows = [];
    let currentId = "";
    let refreshTimer = 0;
    let unsubscribe = subscribe(schedule);
    let built = "";
    function report3(payload) {
      if (typeof onDiagnostic === "function") onDiagnostic(payload);
    }
    function build(list) {
      rows = list;
      body.textContent = "";
      count.textContent = list.length ? list.length + " \u9996" : "";
      const current = getCurrentIndex(currentId || void 0);
      list.forEach((item, index) => {
        const row = document.createElement("div");
        row.className = "amll-playlist-row";
        if (current === index) row.classList.add("amll-playlist-row-active");
        const indexCell = document.createElement("span");
        indexCell.className = "amll-playlist-index";
        indexCell.textContent = String(index + 1);
        const text = document.createElement("div");
        text.className = "amll-playlist-text";
        const name = document.createElement("div");
        name.className = "amll-playlist-name";
        name.textContent = item.name;
        const artist = document.createElement("div");
        artist.className = "amll-playlist-artist";
        artist.textContent = item.artist || item.album || "";
        text.appendChild(name);
        text.appendChild(artist);
        const time = document.createElement("span");
        time.className = "amll-playlist-time";
        time.textContent = formatDuration(item.duration);
        row.appendChild(indexCell);
        row.appendChild(text);
        row.appendChild(time);
        row.addEventListener("click", () => {
          const played = playQueueItem(index);
          report3({ event: "playlist", step: "play", index, played, name: item.name });
          if (played) {
            setTimeout(refresh, 260);
            setTimeout(refresh, 900);
          }
        });
        body.appendChild(row);
      });
      const activeRow = body.querySelector(".amll-playlist-row-active");
      if (activeRow) {
        const target = activeRow.offsetTop - (body.clientHeight - activeRow.offsetHeight) / 2;
        body.scrollTop = Math.max(0, target);
      }
    }
    function signature(list) {
      return list.length + "|" + list.map((item) => item.id).join(",");
    }
    function refresh() {
      refreshTimer = 0;
      const list = getQueue();
      const next = signature(list);
      if (next === built && body.children.length) {
        report3({ event: "playlist", step: "build-skip", rows: list.length });
        return;
      }
      built = next;
      const started = performance.now();
      build(list);
      report3({
        event: "playlist",
        step: "build",
        tookMs: Math.round(performance.now() - started),
        rows: body.children.length
      });
    }
    function schedule() {
      if (refreshTimer) return;
      refreshTimer = setTimeout(refresh, 320);
    }
    function setOpen(next, reason) {
      const value = Boolean(next);
      if (value === opened) return;
      opened = value;
      root.classList.toggle("amll-playlist-open", value);
      if (value) {
        if (!unsubscribe) unsubscribe = subscribe(schedule);
        void root.offsetWidth;
        root.classList.add("amll-playlist-shown");
        report3({ event: "playlist", step: "open", cls: root.className });
        if (body.children.length) {
          schedule();
        } else {
          requestAnimationFrame(() => {
            if (opened) refresh();
          });
        }
      } else {
        root.classList.remove("amll-playlist-shown");
        report3({ event: "playlist", step: "close", reason: reason || "unknown" });
      }
    }
    function setCurrent(songId) {
      const next = String(songId || "");
      if (next === currentId) return;
      currentId = next;
      const previous = body.querySelector(".amll-playlist-row-active");
      if (previous) previous.classList.remove("amll-playlist-row-active");
      const current = getCurrentIndex(currentId || void 0);
      const row = current >= 0 ? body.children[current] : null;
      if (row) row.classList.add("amll-playlist-row-active");
      if (opened && !body.children.length) schedule();
    }
    return {
      element: root,
      setOpen,
      setCurrent,
      refresh,
      get open() {
        return opened;
      }
    };
  }

  // src/overlay.js
  var OPEN_CLASS = "amll-open";
  var SHOWN_CLASS = "amll-shown";
  var SLIDING_CLASS = "amll-sliding";
  function createOverlay(options) {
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
    let suppressTransportClick = false;
    let transportCommandAt = 0;
    let playing = false;
    let loadedSongId = "";
    let activeSongId = "";
    let loadToken = 0;
    let playlist = null;
    let loadedLines = [];
    let pendingSettings = null;
    function el2(tag, className, parent) {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (parent) parent.appendChild(node);
      return node;
    }
    function build() {
      root = el2("div", "amll-root");
      root.setAttribute("role", "dialog");
      root.setAttribute("aria-label", "AMLL \u6B4C\u8BCD");
      host = el2("div", "amll-ui", root);
      bandRegion = el2("div", "amll-band-region", root);
      statusNode = el2("div", "amll-status", root);
      playlist = createPlaylist({
        onDiagnostic,
        onClose: () => {
          if (ui && ui.ready) ui.setPlaylistOpened(false);
        }
      });
      root.appendChild(playlist.element);
      host.addEventListener(
        "pointerdown",
        (event) => {
          if (!playlist || !playlist.open) return;
          const target = event.target;
          if (!target || !target.closest) return;
          if (target.closest(".amll-playlist")) return;
          if (target.closest('[aria-label="\u64AD\u653E\u5217\u8868"]')) return;
          playlist.setOpen(false, "outside");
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
            callInfLink("next");
          },
          onPrevious: () => {
            beginSongSwitch();
            callInfLink("previous");
          },
          onSeek: (position) => {
            callInfLink("seekTo", position);
            bridge.resample();
          },
          onToggleShuffle: () => callInfLink("toggleShuffle"),
          onCycleRepeat: () => callInfLink("toggleRepeat"),
          onVolume: (volume) => callInfLink("setVolume", volume)
        });
      }
      return loadAmll().then((bundle) => {
        ui.mount(host, bundle);
        ui.applySettings(pendingSettings || {});
        if (host) host.removeAttribute("data-empty");
        ui.set({ hideLyricViewAtom: false });
        ui.onPlaylistChange((open2) => {
          if (playlist) playlist.setOpen(open2);
        });
        setTrack(bridge.song);
        if (loadedLines.length) ui.setLines(loadedLines);
        lastPlaying = null;
        lastPositionSent = -1;
        pushPlaybackState(true);
        syncTransport();
        return ui;
      }).catch((error) => {
        if (statusNode) statusNode.textContent = "\u6B4C\u8BCD\u7EC4\u4EF6\u52A0\u8F7D\u5931\u8D25";
        if (onDiagnostic) {
          onDiagnostic({ event: "bundle-failed", error: String(error && error.message || error) });
        }
        return null;
      });
    }
    let switchTimer = 0;
    function setSwitching(active) {
      if (!ui || !ui.ready) return;
      ui.setSwitching(active);
    }
    function beginSongSwitch() {
      setSwitching(true);
      clearTimeout(switchTimer);
      switchTimer = setTimeout(() => setSwitching(false), 2500);
    }
    function endSongSwitch() {
      clearTimeout(switchTimer);
      switchTimer = setTimeout(() => setSwitching(false), 40);
    }
    function callInfLink(method, argument) {
      const api = window.InfLinkApi;
      if (!api || typeof api[method] !== "function") {
        if (onDiagnostic) onDiagnostic({ event: "inflink", step: "missing", method });
        return;
      }
      try {
        api[method](argument);
      } catch (error) {
        if (onDiagnostic) {
          onDiagnostic({ event: "inflink", step: "failed", method, error: String(error && error.message) });
        }
      }
    }
    function coverFromDom() {
      const images = document.querySelectorAll("img");
      let best = "";
      let bestArea = 0;
      for (const image of images) {
        const src = image.currentSrc || image.src || "";
        if (!src || src.indexOf("data:") === 0) continue;
        if (!/music\.126\.net|126\.net/.test(src)) continue;
        const rect = image.getBoundingClientRect();
        if (rect.width < 20 || rect.height < 20) continue;
        const area = rect.width * rect.height;
        if (area > bestArea) {
          bestArea = area;
          best = src;
        }
      }
      return best;
    }
    function crispCover(url) {
      if (!url) return url;
      if (url.indexOf("orpheus://") === 0 || url.indexOf("data:") === 0) return url;
      const cut = url.indexOf("?");
      const base = cut < 0 ? url : url.slice(0, cut);
      if (!/126\.net/.test(base)) return url;
      const params = new URLSearchParams(cut < 0 ? "" : url.slice(cut + 1));
      params.delete("thumbnail");
      params.set("param", "1024y1024");
      return base + "?" + params.toString();
    }
    let coverToken = 0;
    function preloadCover(url, done) {
      const image = new Image();
      image.decoding = "async";
      image.onload = done;
      image.onerror = done;
      image.src = url;
      if (typeof image.decode === "function") image.decode().then(done, function() {
      });
    }
    function setTrack(song) {
      if (!ui) return;
      if (song && !song.cover) {
        const cover = coverFromDom();
        if (cover) {
          song = { ...song, cover };
          if (onDiagnostic) onDiagnostic({ event: "cover", step: "from-dom", value: cover.slice(0, 60) });
        } else if (onDiagnostic) {
          onDiagnostic({ event: "cover", step: "missing", name: song.name });
        }
      }
      if (song && song.cover) {
        const crisp = crispCover(song.cover);
        if (crisp !== song.cover) {
          if (onDiagnostic) onDiagnostic({ event: "cover", step: "crisp", value: crisp.slice(0, 90) });
          const token = coverToken += 1;
          preloadCover(crisp, () => {
            if (token !== coverToken) return;
            if (onDiagnostic) onDiagnostic({ event: "cover", step: "swap" });
            ui.setSong({ ...song, cover: crisp });
          });
        }
      }
      ui.setSong(song);
      if (playlist) playlist.setCurrent(song && song.id);
      if (!song && host) host.setAttribute("data-empty", "true");
      else if (host) host.removeAttribute("data-empty");
    }
    function loadLyrics(song) {
      if (!song || !song.id) {
        activeSongId = "";
        loadedSongId = "";
        loadedLines = [];
        setTrack(null);
        if (statusNode) statusNode.textContent = "";
        if (ui) ui.setLines([]);
        return;
      }
      activeSongId = song.id;
      const token = ++loadToken;
      setTrack(song);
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
      if (statusNode) statusNode.textContent = "";
      const attempts = [];
      ensureUi().then(() => fetchLyrics(song.id, (label, outcome) => attempts.push(label + ": " + outcome))).then((result) => {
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
      }).catch((error) => {
        if (token !== loadToken) return;
        if (statusNode) statusNode.textContent = "\u6B4C\u8BCD\u83B7\u53D6\u5931\u8D25";
        endSongSwitch();
        if (onDiagnostic) {
          onDiagnostic({ song: song.id, error: String(error && error.message || error), attempts });
        }
      });
    }
    function commandPlayPause() {
      if (suppressTransportClick) return;
      const next = !bridge.playing;
      transportCommandAt = performance.now();
      bridge.holdPlaying(next, 700);
      pushPlaybackState(true);
      callInfLink(next ? "play" : "pause");
      if (onDiagnostic) onDiagnostic({ event: "play-pause", value: next });
    }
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
    const POSITION_MIN_MS = 16;
    function pushPlaybackState(force) {
      if (!ui || !ui.ready) return;
      const position = Math.round(bridge.positionMs);
      const isPlaying = bridge.playing;
      if (isPlaying !== lastPlaying) {
        lastPlaying = isPlaying;
        if (onDiagnostic) {
          const debug = bridge.debug || {};
          onDiagnostic({
            event: "playing",
            value: isPlaying,
            status: String(bridge.statusText || ""),
            position: Math.round(bridge.positionMs),
            streak: debug.streak,
            delta: debug.delta
          });
        }
        ui.setPlaying(isPlaying);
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
        const mode = typeof api.getPlayMode === "function" ? api.getPlayMode() : null;
        if (mode) {
          ui.setPlayMode({
            shuffle: Boolean(mode.isShuffling),
            repeat: String(mode.repeatMode || "").toLowerCase()
          });
        }
        const volume = typeof api.getVolume === "function" ? api.getVolume() : null;
        if (volume && typeof volume.volume === "number") {
          ui.setVolume(volume.isMuted ? 0 : volume.volume);
        }
      } catch (error) {
        if (onDiagnostic) {
          onDiagnostic({ event: "inflink", step: "state-failed", error: String(error && error.message) });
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
      lastPushAt = now;
      pushPlaybackState(false);
      if (now - lastTransportAt > 500) {
        lastTransportAt = now;
        syncTransport();
      }
      frames += 1;
      if (!frameWindowStart) frameWindowStart = now;
      if (lastFrameStamp) {
        const gap = now - lastFrameStamp;
        if (gap > maxGap) maxGap = gap;
      }
      lastFrameStamp = now;
      if (now - frameWindowStart >= 3e3) {
        const elapsed = now - frameWindowStart;
        if (onDiagnostic) {
          onDiagnostic({
            event: "fps",
            fps: Math.round(frames * 1e3 / elapsed),
            workMs: Math.round(tickWork * 10 / frames) / 10,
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
      requestAnimationFrame(() => root.classList.add(SHOWN_CLASS));
      bridge.resample();
      const cover = bridge.song && bridge.song.cover;
      if (cover) {
        const preload = new Image();
        preload.src = crispCover(cover);
      }
      lastFrameAt = 0;
      lastPositionSent = -1;
      lastPlaying = null;
      playing = bridge.playing;
      if (statusNode) statusNode.textContent = "\u6B4C\u8BCD\u7EC4\u4EF6\u52A0\u8F7D\u4E2D\u2026";
      if (onDiagnostic) {
        onDiagnostic({
          event: "open",
          song: bridge.song ? bridge.song.id : null,
          name: bridge.song ? bridge.song.name : null,
          artist: bridge.song ? bridge.song.artists : null,
          positionMs: Math.round(bridge.positionMs),
          playing: bridge.playing,
          status: String(bridge.statusText || "")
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
        playlist.setOpen(false, "page-close");
        if (ui && ui.ready) ui.setPlaylistOpened(false);
      }
      root.classList.remove(SHOWN_CLASS);
      scheduleSlideEnd();
      if (ui && ui.ready) ui.setPageOpen(false);
      const node = root;
      closeTimer = setTimeout(() => {
        node.classList.remove(OPEN_CLASS);
        if (ui && ui.ready) ui.setPageOpen(false);
      }, Math.round(520 * animScale));
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrameAt = 0;
      if (onDiagnostic) onDiagnostic({ event: "close" });
      if (typeof options.onClosed === "function") options.onClosed();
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

  // src/player.js
  var SAMPLE_INTERVAL = 100;
  var INFLINK_WAIT = 500;
  var INFLINK_TRIES = 40;
  var JUMP_MS = 1200;
  var SLEW = 0.3;
  function ncm() {
    const api = window.betterncm;
    return api && api.ncm ? api.ncm : null;
  }
  function firstString() {
    for (let index = 0; index < arguments.length; index += 1) {
      const value = arguments[index];
      if (typeof value === "string" && value) return value;
    }
    return "";
  }
  function createInfLinkWatcher(onReady) {
    let timer = 0;
    let tries = 0;
    function stop() {
      if (timer) clearInterval(timer);
      timer = 0;
    }
    function check() {
      const api = window.InfLinkApi;
      if (api && typeof api.getCurrentSong === "function") {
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
    if (!raw || typeof raw !== "object") return null;
    const id = raw.id || raw.songId || raw.ncmId || raw.trackId || "";
    const name = firstString(raw.name, raw.songName, raw.title);
    if (!id && !name) return null;
    const album = raw.album || raw.al || {};
    const cover = raw.cover && typeof raw.cover === "object" ? raw.cover.url : raw.cover;
    let artists = raw.artists || raw.ar || raw.artist || raw.singers || raw.authorName;
    if (Array.isArray(artists)) {
      artists = artists.map((artist) => artist && (artist.name || artist.nickname) || "").filter(Boolean).join("/");
    } else if (artists && typeof artists === "object") {
      artists = firstString(artists.name, artists.nickname);
    }
    return {
      id: id ? String(id) : "",
      name: name || "\u672A\u77E5\u6B4C\u66F2",
      artists: typeof artists === "string" ? artists : "",
      album: firstString(album.name, raw.albumName),
      cover: firstString(cover, raw.picUrl, album.picUrl, raw.imgUrl),
      durationMs: Number(raw.duration || raw.durationMs || raw.dt || album.duration || 0)
    };
  }
  function songFromTitle() {
    const title = String(document.title || "").trim();
    if (!title || title === "\u7F51\u6613\u4E91\u97F3\u4E50") return null;
    const separator = title.lastIndexOf(" - ");
    if (separator <= 0) return { id: "", name: title, artists: "", album: "", cover: "", durationMs: 0 };
    return {
      id: "",
      name: title.slice(0, separator).trim(),
      artists: title.slice(separator + 3).trim(),
      album: "",
      cover: "",
      durationMs: 0
    };
  }
  function parsePlaying(raw) {
    if (typeof raw === "boolean") return raw;
    if (typeof raw === "number") return raw === 1;
    if (raw && typeof raw === "object") {
      return parsePlaying(raw.playing ?? raw.isPlaying ?? raw.playingState ?? raw.status ?? raw.state);
    }
    const text = String(raw || "").trim().toLowerCase();
    if (!text) return false;
    if (/pause|paused|stop|stopped|idle|none|false|^0$/.test(text)) return false;
    return /play|playing|resum|true|^1$/.test(text);
  }
  function readInfLink(api) {
    let rawSong = null;
    let timeline = null;
    let status = "";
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
      const raw = typeof api.getPlaybackStatus === "function" ? api.getPlaybackStatus() : api.playing;
      status = raw;
    } catch (error) {
      status = "";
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
      rawSong = typeof api.getPlayingSong === "function" ? api.getPlayingSong() : null;
    } catch (error) {
      rawSong = null;
    }
    let data = null;
    try {
      const state = typeof api.getPlaying === "function" ? api.getPlaying() : null;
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
      playing: Boolean(data && (typeof data.playing === "boolean" ? data.playing : !data.paused)),
      durationMs: Number(data && data.duration) || song.durationMs
    };
  }
  function createPlayerBridge() {
    let song = null;
    let sample = { positionMs: 0, playing: false, durationMs: 0 };
    let timer = 0;
    let infLink = null;
    let stopWatching = () => {
    };
    let statusText = "";
    let clockPos = 0;
    let clockAt = 0;
    let playingNow = false;
    let eventPlaying = null;
    let driftMs = 0;
    let rewindMs = 0;
    let advanceStreak = 0;
    let lastAdvanceAt = 0;
    let lastRawPosition = -1;
    let lastStatusWord = null;
    let lastDelta = 0;
    let lastAdvanced = false;
    let holdValue = false;
    let holdUntil = 0;
    const HOLD_MS = 300;
    function clockRead() {
      const duration = sample.durationMs || song && song.durationMs || 0;
      const value = playingNow ? clockPos + (performance.now() - clockAt) : clockPos;
      if (value < 0) return 0;
      return duration ? Math.min(value, duration) : value;
    }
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
      const store = confirmedStorePlayState(now);
      let playing;
      if (held) playing = holdValue;
      else if (store.value !== null) playing = store.value;
      else if (store.readable) playing = playingNow;
      else if (eventPlaying === true || state.playing) playing = true;
      else playing = false;
      song = state.song;
      statusText = state.statusText || "";
      if (statusText !== lastStatusWord) {
        lastStatusWord = statusText;
        if (onDiagnosticHook) onDiagnosticHook({ event: "raw-status", word: statusText, playing: state.playing });
      }
      sample = { positionMs: state.positionMs, playing, durationMs: state.durationMs };
      if (changed) song.changedAt = performance.now();
      const resumed = playing && !playingNow;
      clockSetPlaying(playing);
      clockReport(state.positionMs, changed || resumed);
    }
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
    let lastStoredSong = "";
    let sampling = false;
    let storeCandidate = null;
    let storeCandidateAt = 0;
    let storeCandidateSince = 0;
    const STORE_WATCH_MS = 16;
    const STORE_CONFIRM_MS = 32;
    function confirmedStorePlayState(now) {
      const value = storePlayState();
      if (value === null) {
        storeCandidate = null;
        storeCandidateSince = 0;
        return { value: null, readable: false };
      }
      if (value !== storeCandidate) {
        if (storeCandidate !== null && onDiagnosticHook) {
          onDiagnosticHook({ event: "store-raw", value });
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
    function storeSongId() {
      const store = getStore();
      if (!store || typeof store.getState !== "function") return "";
      try {
        const state = store.getState();
        const playing = state && state.playing;
        const current = playing && (playing.curPlaying || playing.playingSong);
        return String(current && (current.id || current.songId) || "");
      } catch (error) {
        return "";
      }
    }
    function watchStore() {
      if (storeWatchTimer) return;
      storeWatchTimer = setInterval(() => {
        const now = performance.now();
        const storedSong = storeSongId();
        if (storedSong && storedSong !== lastStoredSong) {
          lastStoredSong = storedSong;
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
          if (state.value !== null && state.value === holdValue) holdUntil = now;
          return;
        }
        if (state.value === null || state.value === playingNow) return;
        clockSetPlaying(state.value);
        if (onDiagnosticHook) onDiagnosticHook({ event: "store-apply", value: state.value });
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
      if (performance.now() < holdUntil) return;
      eventPlaying = next;
      clockSetPlaying(next);
      if (onDiagnosticHook) {
        onDiagnosticHook({ event: "state", playing: next, at: Math.round(clockRead()) });
      }
      sampleNow();
    }
    function onProgressEvent(detail) {
      const value = detail && (detail.currentMs ?? detail.currentTime ?? detail.position);
      if (value === void 0 || value === null) return;
      const ms = Number(value);
      if (!Number.isFinite(ms)) return;
      clockReport(ms, false);
    }
    function onSeekEvent(detail) {
      const value = detail && (detail.position ?? detail.currentMs ?? detail.currentTime);
      if (value === void 0 || value === null) return;
      const ms = Number(value);
      if (!Number.isFinite(ms)) return;
      clockReport(ms, true);
    }
    let onDiagnosticHook = null;
    function attach(api) {
      infLink = api;
      try {
        api.addEventListener("songChange", sampleNow);
        api.addEventListener("playStateChange", onPlayStateEvent);
        api.addEventListener("progressUpdate", onProgressEvent);
        api.addEventListener("seekUpdate", onSeekEvent);
        if (onDiagnosticHook) onDiagnosticHook({ event: "events", ok: true });
      } catch (error) {
        if (onDiagnosticHook) {
          onDiagnosticHook({ event: "events", ok: false, error: String(error && error.message) });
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
        onDiagnosticHook = typeof handler === "function" ? handler : null;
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
        return sample.durationMs || song && song.durationMs || 0;
      },
      /** Force a fresh read, e.g. right after a seek or a track change. */
      resample: sampleNow
    };
  }

  // src/settings.js
  var FILE_NAME = "amll-lyrics-settings.json";
  var DEFAULTS = {
    size: "medium",
    background: "mesh",
    bgFps: 60,
    bgScale: 1,
    bgStatic: "off",
    animSpeed: "normal",
    blur: "on",
    scale: "on",
    spring: "on",
    wordFade: 0.5,
    translation: "on",
    roman: "on",
    showName: "on",
    showArtist: "on",
    showAlbum: "off",
    showVolume: "on",
    showControls: "on"
  };
  var RENDERER_IDS = ["mesh", "pixi", "titanium", "css-bg"];
  var SECTIONS = [
    {
      id: "lyric",
      title: "\u6B4C\u8BCD\u6837\u5F0F",
      items: [
        {
          type: "select",
          key: "size",
          label: "\u6B4C\u8BCD\u5B57\u4F53\u5927\u5C0F",
          hint: "AMLL \u7684\u5B57\u53F7\u6863\u4F4D\uFF0C\u968F\u7A97\u53E3\u5927\u5C0F\u81EA\u52A8\u7F29\u653E",
          options: [
            ["small", "\u5C0F"],
            ["medium", "\u4E2D"],
            ["large", "\u5927"],
            ["huge", "\u6781\u5927"]
          ]
        },
        {
          type: "switch",
          key: "blur",
          label: "\u542F\u7528\u6B4C\u8BCD\u6A21\u7CCA\u6548\u679C",
          hint: "\u5BF9\u6027\u80FD\u5F71\u54CD\u8F83\u9AD8\uFF0C\u5361\u987F\u65F6\u53EF\u4EE5\u5173\u95ED"
        },
        {
          type: "switch",
          key: "scale",
          label: "\u542F\u7528\u6B4C\u8BCD\u7F29\u653E\u6548\u679C",
          hint: "\u975E\u5F53\u524D\u6B4C\u8BCD\u884C\u4F1A\u7565\u5FAE\u7F29\u5C0F"
        },
        {
          type: "switch",
          key: "spring",
          label: "\u542F\u7528\u6B4C\u8BCD\u884C\u5F39\u7C27\u52A8\u753B",
          hint: "\u5BF9\u6027\u80FD\u5F71\u54CD\u8F83\u9AD8\uFF0C\u5173\u95ED\u540E\u5207\u6362\u66F4\u76F4\u63A5"
        },
        {
          type: "range",
          key: "wordFade",
          label: "\u9010\u8BCD\u6E10\u53D8\u5BBD\u5EA6",
          hint: "0 \u4E3A\u5173\u95ED\u6E10\u53D8\uFF0C0.5 \u63A5\u8FD1 Apple Music",
          min: 0,
          max: 1,
          step: 0.05
        },
        {
          type: "switch",
          key: "translation",
          label: "\u663E\u793A\u7FFB\u8BD1\u6B4C\u8BCD",
          hint: "\u6709\u7FFB\u8BD1\u65F6\u663E\u793A\u5728\u539F\u6587\u4E0B\u65B9"
        },
        {
          type: "switch",
          key: "roman",
          label: "\u663E\u793A\u97F3\u8BD1\u6B4C\u8BCD",
          hint: "\u6709\u97F3\u8BD1\u65F6\u663E\u793A\u5728\u539F\u6587\u4E0B\u65B9"
        }
      ]
    },
    {
      id: "background",
      title: "\u80CC\u666F",
      items: [
        {
          type: "select",
          key: "background",
          label: "\u80CC\u666F\u6E32\u67D3\u5668",
          hint: "\u548C AMLL Player \u7684\u8BBE\u7F6E\u9875\u4E00\u81F4\uFF0C\u7F3A\u7701\u662F\u7F51\u683C\u6E10\u53D8",
          options: [
            ["mesh", "\u7F51\u683C\u6E10\u53D8"],
            ["pixi", "PixiJS \u6D41\u52A8"],
            ["titanium", "\u949B\u91D1\u5C5E\u6D41\u6C99"],
            ["css-bg", "CSS \u80CC\u666F"]
          ]
        },
        {
          type: "range",
          key: "bgFps",
          label: "\u80CC\u666F\u6700\u9AD8\u5E27\u6570",
          hint: "AMLL \u7684 lyricBackgroundFPS\uFF0C\u8D8A\u9AD8\u8D8A\u5403 CPU",
          min: 1,
          max: 120,
          step: 1
        },
        {
          type: "range",
          key: "bgScale",
          label: "\u80CC\u666F\u6E32\u67D3\u500D\u7387",
          hint: "AMLL \u7684 lyricBackgroundRenderScale\uFF0C\u8D8A\u4F4E\u8D8A\u7701",
          min: 0.25,
          max: 1.5,
          step: 0.05
        },
        {
          type: "switch",
          key: "bgStatic",
          label: "\u80CC\u666F\u9759\u6001\u6A21\u5F0F",
          hint: "\u53EA\u5728\u5207\u6B4C\u65F6\u66F4\u65B0\u80CC\u666F\uFF0C\u5361\u987F\u65F6\u53EF\u4EE5\u6253\u5F00"
        }
      ]
    },
    {
      id: "motion",
      title: "\u52A8\u753B",
      items: [
        {
          type: "select",
          key: "animSpeed",
          label: "\u52A8\u753B\u901F\u5EA6",
          hint: "\u6B4C\u8BCD\u9875\u5347\u8D77\uFF0F\u6536\u8D77\u3001\u64AD\u653E\u5217\u8868\u3001\u8BBE\u7F6E\u9875\u7684\u8FC7\u6E21\u65F6\u957F",
          options: [
            ["slow", "\u6162\uFF081.6 \u500D\u65F6\u957F\uFF09"],
            ["normal", "\u6B63\u5E38"],
            ["fast", "\u5FEB\uFF080.6 \u500D\u65F6\u957F\uFF09"]
          ]
        }
      ]
    },
    {
      id: "info",
      title: "\u6B4C\u66F2\u4FE1\u606F",
      items: [
        { type: "switch", key: "showName", label: "\u663E\u793A\u6B4C\u66F2\u540D\u79F0" },
        { type: "switch", key: "showArtist", label: "\u663E\u793A\u6B4C\u66F2\u4F5C\u8005" },
        { type: "switch", key: "showAlbum", label: "\u663E\u793A\u4E13\u8F91\u540D\u79F0" },
        { type: "switch", key: "showVolume", label: "\u663E\u793A\u97F3\u91CF\u63A7\u5236" },
        { type: "switch", key: "showControls", label: "\u663E\u793A\u5E95\u90E8\u64AD\u653E\u63A7\u5236" }
      ]
    },
    { id: "about", title: "\u5173\u4E8E", about: true }
  ];
  function el(tag, className, parent) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (parent) parent.appendChild(node);
    return node;
  }
  function isOn(value) {
    return value === true || value === "on";
  }
  function createSettings(options) {
    const { onApply, onDiagnostic, resolvePath, version } = options || {};
    let values = { ...DEFAULTS };
    let root = null;
    let bodyNode = null;
    let titleNode = null;
    let activeSection = SECTIONS[0].id;
    let writeQueue2 = Promise.resolve();
    let loaded = false;
    function notify(reason) {
      if (typeof onApply === "function") onApply({ ...values }, reason || "change");
    }
    function persist() {
      if (typeof resolvePath !== "function") return;
      const text = JSON.stringify(values);
      const payload = text.length < 1024 ? text + " ".repeat(1024 - text.length) : text;
      writeQueue2 = writeQueue2.then(() => resolvePath(FILE_NAME)).then((path) => {
        const api = window.betterncm;
        if (path && api && api.fs && typeof api.fs.writeFileText === "function") {
          api.fs.writeFileText(path, payload);
        }
      }).catch(() => {
      });
    }
    function read() {
      if (loaded || typeof resolvePath !== "function") return Promise.resolve(values);
      loaded = true;
      return resolvePath(FILE_NAME).then((path) => {
        const api = window.betterncm;
        if (!path || !api || !api.fs || typeof api.fs.readFileText !== "function") return null;
        return api.fs.readFileText(path);
      }).then((text) => {
        if (typeof text !== "string") {
          if (onDiagnostic) onDiagnostic({ event: "settings", step: "defaults" });
          return null;
        }
        const start = text.indexOf("{");
        if (start < 0) {
          if (onDiagnostic) onDiagnostic({ event: "settings", step: "defaults" });
          return null;
        }
        const parsed = JSON.parse(text.slice(start));
        const next = { ...DEFAULTS };
        for (const key of Object.keys(DEFAULTS)) {
          if (typeof DEFAULTS[key] === "number") {
            if (typeof parsed[key] === "number" && isFinite(parsed[key])) next[key] = parsed[key];
          } else if (typeof parsed[key] === "string") {
            next[key] = parsed[key];
          }
        }
        values = next;
        if (!RENDERER_IDS.includes(values.background)) values.background = "mesh";
        if (onDiagnostic) onDiagnostic({ event: "settings", step: "loaded", values });
        notify("load");
        return values;
      }).catch((error) => {
        if (onDiagnostic) {
          onDiagnostic({
            event: "settings",
            step: "load-failed",
            error: String(error && error.message || error)
          });
        }
        return null;
      });
    }
    function set(key, value) {
      if (values[key] === value) return;
      values = { ...values, [key]: value };
      paint();
      notify("change");
      persist();
      if (onDiagnostic) onDiagnostic({ event: "settings", step: "set", key, value });
    }
    function buildSelect(item) {
      const segment = el("div", "amll-seg");
      segment.setAttribute("role", "radiogroup");
      segment.setAttribute("aria-label", item.label);
      for (const [value, text] of item.options) {
        const button = el("button", "amll-seg-btn", segment);
        button.type = "button";
        button.setAttribute("role", "radio");
        button.setAttribute("data-key", item.key);
        button.setAttribute("data-value", value);
        button.textContent = text;
        button.addEventListener("click", () => set(item.key, value));
      }
      return segment;
    }
    function buildSwitch(item) {
      const button = el("button", "amll-switch");
      button.type = "button";
      button.setAttribute("role", "switch");
      button.setAttribute("data-key", item.key);
      button.setAttribute("aria-label", item.label);
      el("span", "amll-switch-knob", button);
      button.addEventListener("click", () => set(item.key, isOn(values[item.key]) ? "off" : "on"));
      return button;
    }
    function buildRange(item) {
      const wrap2 = el("div", "amll-setting-control");
      const input = el("input", "amll-range", wrap2);
      input.type = "range";
      input.min = String(item.min);
      input.max = String(item.max);
      input.step = String(item.step);
      input.setAttribute("data-key", item.key);
      input.setAttribute("aria-label", item.label);
      const readout = el("span", "amll-range-value", wrap2);
      readout.setAttribute("data-readout", item.key);
      input.addEventListener("input", () => set(item.key, Number(input.value)));
      return wrap2;
    }
    function buildAbout() {
      const wrap2 = el("div", "amll-about");
      const name = el("div", "amll-about-name", wrap2);
      name.textContent = "AMLL Lyrics";
      const lines = [
        ["\u7248\u672C", version || "0.2.0"],
        ["\u6E32\u67D3", "Apple Music-like Lyrics \xB7 AMLL Player \u7684\u6B4C\u8BCD\u9875"],
        ["\u6B4C\u8BCD", "\u7F51\u6613\u4E91\u9010\u8BCD\u6B4C\u8BCD\uFF08YRC\uFF09\uFF0C\u5931\u8D25\u65F6\u9000\u56DE\u9010\u884C\u6B4C\u8BCD"],
        ["\u64AD\u653E\u72B6\u6001", "InfLink \u63D2\u4EF6"],
        ["\u5FEB\u6377\u952E", "Esc \u5173\u95ED \xB7 Ctrl/\u2318 + Alt/Shift + L \u5F00\u5173\u6B4C\u8BCD\u9875"],
        ["\u5165\u53E3", "\u53F3\u4E0B\u89D2\u6309\u94AE \xB7 \u64AD\u653E\u680F\u6B4C\u66F2\u4FE1\u606F \xB7 \u6B4C\u8BCD\u9875\u8BBE\u7F6E\u56FE\u6807"]
      ];
      for (const pair of lines) {
        const line = el("div", "amll-about-line", wrap2);
        line.textContent = pair[0] + "\uFF1A" + pair[1];
      }
      const link = el("a", "amll-about-line amll-about-link", wrap2);
      link.href = "https://github.com/yuzh0816/amll-lyrics";
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = "github.com/yuzh0816/amll-lyrics";
      return wrap2;
    }
    function build() {
      root = el("div", "amll-settings");
      root.setAttribute("role", "dialog");
      root.setAttribute("aria-label", "\u6B4C\u8BCD\u8BBE\u7F6E");
      root.setAttribute("aria-hidden", "true");
      const page = el("div", "amll-settings-page", root);
      const nav = el("aside", "amll-settings-nav", page);
      const navTitle = el("div", "amll-nav-title", nav);
      navTitle.textContent = "\u8BBE\u7F6E";
      for (const section of SECTIONS) {
        const button = el("button", "amll-nav-item", nav);
        button.type = "button";
        button.setAttribute("data-section", section.id);
        button.textContent = section.title;
        button.addEventListener("click", () => showSection(section.id));
      }
      const main = el("main", "amll-settings-main", page);
      const head = el("header", "amll-settings-head", main);
      titleNode = el("h2", "amll-settings-title", head);
      const closeButton = el("button", "amll-settings-close", head);
      closeButton.type = "button";
      closeButton.title = "\u5173\u95ED\uFF08Esc\uFF09";
      closeButton.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
      closeButton.addEventListener("click", close);
      bodyNode = el("div", "amll-settings-body", main);
      document.body.appendChild(root);
      showSection(activeSection);
    }
    function showSection(id) {
      activeSection = id;
      const section = SECTIONS.filter((item) => item.id === id)[0] || SECTIONS[0];
      if (titleNode) titleNode.textContent = section.title;
      for (const button of root.querySelectorAll(".amll-nav-item")) {
        button.classList.toggle("is-on", button.getAttribute("data-section") === section.id);
      }
      if (!bodyNode) return;
      bodyNode.innerHTML = "";
      if (section.about) {
        bodyNode.appendChild(buildAbout());
        return;
      }
      for (const item of section.items) {
        const row = el("div", "amll-setting", bodyNode);
        const text = el("div", "amll-setting-text", row);
        const label = el("span", "amll-setting-label", text);
        label.textContent = item.label;
        if (item.hint) {
          const hint = el("span", "amll-setting-hint", text);
          hint.textContent = item.hint;
        }
        if (item.type === "select") {
          row.appendChild(buildSelect(item));
        } else if (item.type === "switch") {
          const control = el("div", "amll-setting-control", row);
          control.appendChild(buildSwitch(item));
        } else if (item.type === "range") {
          row.appendChild(buildRange(item));
        }
      }
      paint();
    }
    function paint() {
      if (!root) return;
      for (const button of root.querySelectorAll(".amll-seg-btn")) {
        const on = values[button.getAttribute("data-key")] === button.getAttribute("data-value");
        button.classList.toggle("is-on", on);
        button.setAttribute("aria-checked", on ? "true" : "false");
      }
      for (const button of root.querySelectorAll(".amll-switch")) {
        const on = isOn(values[button.getAttribute("data-key")]);
        button.classList.toggle("is-on", on);
        button.setAttribute("aria-checked", on ? "true" : "false");
      }
      for (const input of root.querySelectorAll(".amll-range")) {
        const key = input.getAttribute("data-key");
        if (document.activeElement !== input) input.value = String(values[key]);
        const readout = root.querySelector('[data-readout="' + key + '"]');
        if (readout) {
          const value = Number(values[key]);
          readout.textContent = Number.isInteger(value) ? String(value) : value.toFixed(2);
        }
      }
    }
    let closeTimer = 0;
    function open() {
      if (onDiagnostic) onDiagnostic({ event: "settings", step: "open-start" });
      if (!root) build();
      if (root.parentElement !== document.body) {
        document.body.appendChild(root);
        root.classList.remove("amll-settings-docked");
      }
      clearTimeout(closeTimer);
      root.classList.add("amll-settings-open");
      requestAnimationFrame(() => root && root.classList.add("amll-settings-shown"));
      root.setAttribute("aria-hidden", "false");
      paint();
      if (onDiagnostic) onDiagnostic({ event: "settings", step: "open" });
    }
    let dockedHost = null;
    let dockedWatch = 0;
    function mountDocked() {
      if (!root) build();
      if (!dockedHost) {
        dockedHost = el("div", "amll-config-host");
        dockedWatch = setInterval(() => {
          if (!dockedHost || !dockedHost.isConnected) return;
          if (root.parentElement === dockedHost) return;
          if (root.classList.contains("amll-settings-open") && !root.classList.contains("amll-settings-docked")) return;
          dockInto(dockedHost);
        }, 800);
      }
      dockInto(dockedHost);
      return dockedHost;
    }
    function dockInto(host) {
      host.appendChild(root);
      root.classList.remove("amll-settings-shown");
      root.classList.add("amll-settings-docked", "amll-settings-open");
      root.setAttribute("aria-hidden", "false");
      read().then(() => paint());
      paint();
      if (onDiagnostic) onDiagnostic({ event: "settings", step: "docked" });
    }
    function close() {
      if (!root || !root.classList.contains("amll-settings-open")) return;
      root.classList.remove("amll-settings-shown");
      root.setAttribute("aria-hidden", "true");
      const node = root;
      closeTimer = setTimeout(() => node.classList.remove("amll-settings-open"), 220);
    }
    return {
      get values() {
        return { ...values };
      },
      load: read,
      open,
      close,
      mountDocked,
      toggle() {
        if (root && root.classList.contains("amll-settings-open")) close();
        else open();
      },
      set,
      isOpen() {
        return Boolean(root && root.classList.contains("amll-settings-open"));
      }
    };
  }

  // src/ncm-compat.js
  var RETRY_MS = 500;
  var RETRY_LIMIT = 120;
  var SONG_GETTERS = ["getCurrentSong", "getCurrentSongInfo", "getPlayingSong"];
  function getPlayingList() {
    return { data: getQueue() };
  }
  function inflink() {
    const api = window.InfLinkApi;
    if (!api) return null;
    return SONG_GETTERS.some((name) => typeof api[name] === "function") ? api : null;
  }
  function readVia(names) {
    const api = inflink();
    if (!api) return null;
    for (const name of names) {
      if (typeof api[name] !== "function") continue;
      try {
        const value = api[name]();
        if (value) return value;
      } catch (error) {
      }
    }
    return null;
  }
  function normalize2(raw) {
    if (!raw) return null;
    const song = Object.assign({}, raw);
    song.id = raw.id || raw.ncmId || raw.trackId || null;
    song.name = raw.name || raw.songName || "";
    song.duration = raw.duration || raw.dt || 0;
    song.artist = raw.artist || raw.authorName || "";
    song.album = raw.album || raw.albumName || "";
    song.picUrl = raw.picUrl || raw.cover || "";
    return song;
  }
  function readSong() {
    return normalize2(readVia(SONG_GETTERS));
  }
  function readStatus() {
    return readVia(["getPlaybackStatus", "getStatus"]);
  }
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
      type: "normal",
      alias: song.alias || song.alia || [],
      artist: song.artist || "",
      album: song.album || ""
    };
  }
  function asPredicate(input) {
    if (typeof input === "function") return input;
    const name = String(input);
    return function matches(value) {
      try {
        if (typeof value === "function") {
          return value.name === name || String(value).indexOf(name) >= 0;
        }
        return value !== null && typeof value === "object" && name in value;
      } catch (error) {
        return false;
      }
    };
  }
  function wrap(original) {
    if (typeof original !== "function") return original;
    return function guarded() {
      const args = Array.prototype.slice.call(arguments);
      if (args.length) args[0] = asPredicate(args[0]);
      try {
        return original.apply(this, args);
      } catch (error) {
        return args[0] && typeof args[0] === "function" && arguments.length > 1 ? [] : null;
      }
    };
  }
  function patch() {
    const ncm2 = window.betterncm && window.betterncm.ncm;
    if (!ncm2) return false;
    if (ncm2.__bnPlayerCompat) return true;
    let nativePlaying = null;
    try {
      nativePlaying = ncm2.getPlaying();
    } catch (error) {
      nativePlaying = null;
    }
    if (nativePlaying) return true;
    ncm2.getPlaying = getPlaying;
    ncm2.getPlayingSong = getPlayingSong;
    ncm2.searchForData = wrap(ncm2.searchForData);
    ncm2.searchApiFunction = wrap(ncm2.searchApiFunction);
    ncm2.findApiFunction = wrap(ncm2.findApiFunction);
    const findNative = ncm2.findNativeFunction;
    if (typeof findNative === "function") {
      ncm2.findNativeFunction = function findNativeFunction(source, hints) {
        try {
          return findNative.call(ncm2, source, hints || []);
        } catch (error) {
          return void 0;
        }
      };
    }
    ncm2.getPlaybackStatus = readStatus;
    ncm2.getPlayingList = getPlayingList;
    ncm2.__bnPlayerCompat = true;
    if (typeof ncm2.addEventListener !== "function" && inflink()) {
      ncm2.addEventListener = function addEventListener(type, listener) {
        const api = inflink();
        if (api && typeof api.addEventListener === "function") api.addEventListener(type, listener);
      };
    }
    return true;
  }
  function installNcmCompat() {
    if (patch()) return;
    let attempts = 0;
    const timer = setInterval(() => {
      attempts += 1;
      if (patch() || attempts > RETRY_LIMIT) clearInterval(timer);
    }, RETRY_MS);
  }

  // src/main.js
  if (typeof Array.prototype.findLast !== "function") {
    Object.defineProperty(Array.prototype, "findLast", {
      configurable: true,
      writable: true,
      value(predicate, thisArg) {
        for (let index = this.length - 1; index >= 0; index -= 1) {
          if (predicate.call(thisArg, this[index], index, this)) return this[index];
        }
        return void 0;
      }
    });
  }
  if (typeof Array.prototype.findLastIndex !== "function") {
    Object.defineProperty(Array.prototype, "findLastIndex", {
      configurable: true,
      writable: true,
      value(predicate, thisArg) {
        for (let index = this.length - 1; index >= 0; index -= 1) {
          if (predicate.call(thisArg, this[index], index, this)) return index;
        }
        return -1;
      }
    });
  }
  if (!window.__amllLyricsBooted) {
    window.__amllLyricsBooted = true;
    boot();
  }
  function boot() {
    const bridge = createPlayerBridge();
    bridge.setDiagnostic(report2);
    const overlay = createOverlay({
      bridge,
      onDiagnostic: report2,
      onOpenSettings: () => settings.open()
    });
    const settings = createSettings({
      version: "0.8.7",
      resolvePath: (fileName) => dataPath().then((base) => base ? base.replace(/[\\/]+$/, "") + "/" + fileName : ""),
      onApply: (values, reason) => {
        const scale = ANIM_SCALE[values.animSpeed] || 1;
        document.documentElement.style.setProperty("--amll-anim", String(scale));
        overlay.setAnimScale(scale);
        overlay.applySettings(values);
        report2({ event: "settings-apply", reason, values });
      },
      onDiagnostic: (payload) => report2(payload)
    });
    window.__amllLyrics = { bridge, overlay, settings };
    window.__amllDiag = report2;
    window.__amllWriteDiag = writeDiag;
    watchErrors(report2);
    whenBodyReady(() => {
      bridge.start();
      watchKeyboard();
      watchPlaybar();
      settings.load();
      whenViewportReady(() => {
        injectStyles();
        installNcmCompat();
        report2({
          event: "ready",
          hasBetterncm: Boolean(window.betterncm),
          hasNcm: Boolean(window.betterncm && window.betterncm.ncm),
          styled: Boolean(document.getElementById("amll-lyrics-style")),
          viewport: [window.innerWidth, window.innerHeight]
        });
      });
    });
    const ANIM_SCALE = { slow: 1.6, normal: 1, fast: 0.6 };
    function watchKeyboard() {
      const onKeyDown = (event) => {
        if (event.key === "Escape" && settings.isOpen()) {
          settings.close();
          event.stopPropagation();
          return;
        }
        if (event.key === "Escape" && overlay.isOpen()) {
          overlay.close();
          event.stopPropagation();
          return;
        }
        const combo = (event.ctrlKey || event.metaKey) && (event.altKey || event.shiftKey);
        if (combo && (event.key === "p" || event.key === "P")) {
          event.preventDefault();
          event.stopPropagation();
          overlay.commandPlayPause();
          return;
        }
        if (combo && (event.key === "l" || event.key === "L")) {
          event.preventDefault();
          injectStyles();
          overlay.toggle();
        }
      };
      const frames = /* @__PURE__ */ new Set();
      const attach = (view) => {
        if (!view || frames.has(view)) return;
        try {
          view.addEventListener("keydown", onKeyDown, true);
          frames.add(view);
        } catch (error) {
        }
      };
      const attachAll = () => {
        attach(window);
        const nodes = document.querySelectorAll("iframe, frame");
        for (let index = 0; index < nodes.length; index += 1) {
          try {
            attach(nodes[index].contentWindow);
          } catch (error) {
          }
        }
      };
      attachAll();
      setInterval(attachAll, 3e3);
    }
    function watchPlaybar() {
      const onPointer = (event) => {
        if (event.button !== 0 || event.defaultPrevented) return;
        if (!isSongInfoClick(event)) return;
        report2({ event: "playbar-click" });
        event.preventDefault();
        event.stopPropagation();
        if (typeof event.stopImmediatePropagation === "function") event.stopImmediatePropagation();
        injectStyles();
        overlay.open();
      };
      document.addEventListener("click", onPointer, true);
    }
    function isSongInfoClick(event) {
      const height = window.innerHeight;
      const width = window.innerWidth;
      if (!(event.clientY >= height - 100)) return false;
      const name = bridge.song && bridge.song.name ? bridge.song.name : "";
      const limit = Math.min(220, Math.max(160, width * 0.18));
      let node = event.target;
      for (let depth = 0; node && node !== document.body && depth < 14; depth += 1) {
        const rect = node.getBoundingClientRect();
        if (rect.height >= 8 && rect.left < limit && rect.right <= limit + 120 && rect.bottom > height - 100) {
          if (!name || String(node.textContent || "").indexOf(name) >= 0) return true;
        }
        node = node.parentElement;
      }
      return false;
    }
  }
  function injectStyles() {
    if (document.getElementById("amll-lyrics-style")) return;
    const style = document.createElement("style");
    style.id = "amll-lyrics-style";
    style.textContent = style_default + "\n" + style_default2;
    (document.head || document.documentElement).appendChild(style);
  }
  function watchErrors(report3) {
    window.addEventListener("error", (event) => {
      if (String(event && event.message).indexOf("ResizeObserver") >= 0) return;
      report3({
        event: "error",
        message: String(event && event.message || ""),
        source: String(event && event.filename || "").slice(-40),
        line: event && event.lineno,
        stack: String(event && event.error && event.error.stack || "").slice(0, 300)
      });
    });
    window.addEventListener("unhandledrejection", (event) => {
      const reason = event && event.reason;
      const message = String(reason && reason.message || reason || "").slice(0, 200);
      if (!message || message === "[object Object]") return;
      report3({ event: "rejection", message });
    });
  }
  function whenBodyReady(callback) {
    if (document.body) {
      callback();
      return;
    }
    const timer = setInterval(() => {
      if (!document.body) return;
      clearInterval(timer);
      callback();
    }, 100);
  }
  function whenViewportReady(callback) {
    if (window.innerWidth > 300 && window.innerHeight > 300) {
      callback();
      return;
    }
    const timer = setInterval(() => {
      if (window.innerWidth <= 300 || window.innerHeight <= 300) return;
      clearInterval(timer);
      callback();
    }, 150);
  }
  var cachedDataPath = "";
  function dataPath() {
    if (cachedDataPath) return Promise.resolve(cachedDataPath);
    const api = window.betterncm && window.betterncm.app;
    if (!api || typeof api.getDataPath !== "function") return Promise.resolve("");
    try {
      return Promise.resolve(api.getDataPath()).then((path) => {
        cachedDataPath = path ? String(path) : "";
        return cachedDataPath;
      }).catch(() => "");
    } catch (error) {
      return Promise.resolve("");
    }
  }
  var diagEvents = [];
  function report2(payload) {
    diagEvents.push({ ms: Math.round(performance.now()), ...payload });
    if (diagEvents.length > 80) diagEvents.shift();
    writeDiag("amll-diag.txt", JSON.stringify(diagEvents));
  }
  var writeQueue = Promise.resolve();
  function writeDiag(fileName, text) {
    writeQueue = writeQueue.then(() => dataPath()).then((base) => writeAt(base, fileName, text)).catch(() => {
    });
    return writeQueue;
  }
  function writeAt(base, fileName, text) {
    if (!base) return;
    const target = base.replace(/[\\/]+$/, "") + "/" + fileName;
    const api = window.betterncm;
    const payload = text.length < 8192 ? text + " ".repeat(8192 - text.length) : text;
    try {
      if (api && api.fs && typeof api.fs.writeFileText === "function") {
        api.fs.writeFileText(target, payload);
        return;
      }
    } catch (error) {
    }
    try {
      if (typeof BETTERNCM_API_PATH !== "string" || typeof BETTERNCM_API_KEY !== "string") return;
      fetch(BETTERNCM_API_PATH + "/fs/write_file_text?path=" + encodeURIComponent(target), {
        method: "POST",
        headers: { BETTERNCM_API_KEY },
        body: payload
      });
    } catch (error) {
    }
  }
})();
