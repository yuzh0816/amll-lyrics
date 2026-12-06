// AMLL Lyrics - Apple Music-like Lyrics for NetEase Cloud Music.
//
// Entry point. The renderer evaluates this file at document start, before <body>
// exists, and only sizes its viewport once its own layout is up; every visible
// step waits for that. The plugin owns only its own nodes - it reads the client's
// state but never rewrites its markup.

import amllStyles from '@applemusic-like-lyrics/core/style.css';
import styles from './style.css';
import { createOverlay } from './overlay.js';
import { createPlayerBridge } from './player.js';

if (!window.__amllLyricsBooted) {
  window.__amllLyricsBooted = true;
  boot();
}

function boot() {
  const bridge = createPlayerBridge();
  let entryButton = null;
  const overlay = createOverlay({
    bridge,
    onDiagnostic: report,
    onClosed: () => syncEntry()
  });
  window.__amllLyrics = { bridge, overlay };

  function syncEntry() {
    if (!entryButton) return;
    entryButton.classList.toggle('amll-entry-on', overlay.isOpen());
  }

  whenBodyReady(() => {
    bridge.start();
    watchKeyboard();
    whenViewportReady(() => {
      // The client replaces its own document content during startup, which drops
      // anything appended to documentElement before that.
      injectStyles();
      entryButton = createEntryButton(() => {
        injectStyles();
        overlay.toggle();
        syncEntry();
      });
      syncEntry();
      report({
        event: 'ready',
        hasBetterncm: Boolean(window.betterncm),
        hasNcm: Boolean(window.betterncm && window.betterncm.ncm),
        styled: Boolean(document.getElementById('amll-lyrics-style')),
        viewport: [window.innerWidth, window.innerHeight],
        button: entryButton
          ? (function (rect) {
              return [Math.round(rect.left), Math.round(rect.top), Math.round(rect.width), Math.round(rect.height)];
            })(entryButton.getBoundingClientRect())
          : null
      });
    });
  });

  function watchKeyboard() {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && overlay.isOpen()) {
        overlay.close();
        syncEntry();
        event.stopPropagation();
        return;
      }
      const combo = (event.ctrlKey || event.metaKey) && (event.altKey || event.shiftKey);
      if (combo && (event.key === 'l' || event.key === 'L')) {
        event.preventDefault();
        injectStyles();
        overlay.toggle();
        syncEntry();
      }
    };

    // The client renders its pages inside a same-origin iframe, so keystrokes only
    // reach the top window while its own chrome has focus. Listening on every
    // frame keeps the shortcut working wherever the user's focus is.
    const frames = new Set();
    const attach = (view) => {
      if (!view || frames.has(view)) return;
      try {
        view.addEventListener('keydown', onKeyDown, true);
        frames.add(view);
      } catch (error) {
        // Cross-origin frame: nothing to do.
      }
    };
    const attachAll = () => {
      attach(window);
      const nodes = document.querySelectorAll('iframe, frame');
      for (let index = 0; index < nodes.length; index += 1) {
        try {
          attach(nodes[index].contentWindow);
        } catch (error) {
          // ignore
        }
      }
    };
    attachAll();
    setInterval(attachAll, 3000);
  }
}

function injectStyles() {
  if (document.getElementById('amll-lyrics-style')) return;
  const style = document.createElement('style');
  style.id = 'amll-lyrics-style';
  style.textContent = amllStyles + '\n' + styles;
  (document.head || document.documentElement).appendChild(style);
}

/** Wait for a body rather than for `load`: the script runs before either. */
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

/** Wait for a real viewport: a fixed child of a 0x0 viewport lands off screen. */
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

function createEntryButton(onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'amll-entry';
  button.title = 'Apple Music 风格歌词（Ctrl+Alt+L）';
  button.setAttribute('aria-label', '打开 Apple Music 风格歌词');
  button.innerHTML =
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">' +
    '<path d="M5 8.2h9.4M5 12h6.4M5 15.8h9.4" fill="none" stroke="currentColor" ' +
    'stroke-width="1.9" stroke-linecap="round"/>' +
    '<circle cx="18.2" cy="8" r="1.6" fill="currentColor"/>' +
    '<circle cx="18.2" cy="15.6" r="1.6" fill="currentColor"/>' +
    '</svg>';
  button.addEventListener('click', onClick);
  document.body.appendChild(button);
  return button;
}

// betterncm.app.getDataPath() resolves to a promise in this build, so the path is
// resolved once and cached instead of being compared as a string by mistake.
let cachedDataPath = '';

function dataPath() {
  if (cachedDataPath) return Promise.resolve(cachedDataPath);
  const api = window.betterncm && window.betterncm.app;
  if (!api || typeof api.getDataPath !== 'function') return Promise.resolve('');
  try {
    return Promise.resolve(api.getDataPath())
      .then((path) => {
        cachedDataPath = path ? String(path) : '';
        return cachedDataPath;
      })
      .catch(() => '');
  } catch (error) {
    return Promise.resolve('');
  }
}

/**
 * Diagnostics land next to the plugin data, so a failed mount, an empty lyric
 * track or a parse error can be diagnosed without opening devtools.
 */
function report(payload) {
  writeDiag('amll-diag.txt', JSON.stringify({ at: new Date().toISOString(), ...payload }, null, 1));
}

/**
 * Diagnostics go through the framework's own fs bridge: the localhost HTTP route
 * is subject to fetch rewrites and connection races, and a diagnostic that
 * silently fails is worse than none.
 */
function writeDiag(fileName, text) {
  return dataPath().then((base) => writeAt(base, fileName, text));
}

function writeAt(base, fileName, text) {
  if (!base) return;
  const target = base.replace(/[\\/]+$/, '') + '/' + fileName;
  const api = window.betterncm;
  try {
    if (api && api.fs && typeof api.fs.writeFileText === 'function') {
      api.fs.writeFileText(target, text);
      return;
    }
  } catch (error) {
    /* fall through to the http route */
  }
  try {
    if (typeof BETTERNCM_API_PATH !== 'string' || typeof BETTERNCM_API_KEY !== 'string') return;
    fetch(BETTERNCM_API_PATH + '/fs/write_file_text?path=' + encodeURIComponent(target), {
      method: 'POST',
      headers: { BETTERNCM_API_KEY: BETTERNCM_API_KEY },
      body: text
    });
  } catch (error) {
    /* diagnostics must never break the plugin */
  }
}
