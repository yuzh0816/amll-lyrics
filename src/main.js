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
import { createSettings } from './settings.js';
import { installNcmCompat } from './ncm-compat.js';
import { getQueue, getCurrentIndex, playQueueItem, getLastError } from './queue.js';

// CEF 91 is missing Array.prototype.findLast, and the bundled lyric parser uses
// it on every multi-timestamp line - without this, LRC lyrics fail to parse.
if (typeof Array.prototype.findLast !== 'function') {
  Object.defineProperty(Array.prototype, 'findLast', {
    configurable: true,
    writable: true,
    value(predicate, thisArg) {
      for (let index = this.length - 1; index >= 0; index -= 1) {
        if (predicate.call(thisArg, this[index], index, this)) return this[index];
      }
      return undefined;
    }
  });
}
if (typeof Array.prototype.findLastIndex !== 'function') {
  Object.defineProperty(Array.prototype, 'findLastIndex', {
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
  const overlay = createOverlay({
    bridge,
    onDiagnostic: report,
    onOpenSettings: () => settings.open()
  });
  const settings = createSettings({
    version: '0.4.0',
    resolvePath: (fileName) => dataPath().then((base) => (base ? base.replace(/[\\/]+$/, '') + '/' + fileName : '')),
    onApply: (values, reason) => {
      overlay.applySettings(values);
      report({ event: 'settings-apply', reason, values });
    },
    onDiagnostic: (payload) => report(payload)
  });
  window.__amllLyrics = { bridge, overlay, settings };
  window.__amllDiag = report;
  window.__amllWriteDiag = writeDiag;

  watchErrors(report);
  whenBodyReady(() => {
    bridge.start();
    watchKeyboard();
    watchPlaybar();
    settings.load();
    whenViewportReady(() => {
      // The client replaces its own document content during startup, which drops
      // anything appended to documentElement before that.
      // The page is opened the way the client's own playbar opens its player:
      // from the track info, not from chrome the plugin adds on top.
      injectStyles();
      installNcmCompat();
      setTimeout(probeNative, 6000);
      report({
        event: 'ready',
        hasBetterncm: Boolean(window.betterncm),
        hasNcm: Boolean(window.betterncm && window.betterncm.ncm),
        styled: Boolean(document.getElementById('amll-lyrics-style')),
        viewport: [window.innerWidth, window.innerHeight]
      });
    });
  });

  // Temporary: what is actually drawn at the bottom-right of the lyric page?
  function probeNative() {
    const page = document.querySelector('#amll-prebuilt-player');
    if (!page) {
      report({ event: 'native', step: 'no-page' });
      return;
    }
    const labels = [];
    page.querySelectorAll('[aria-label], [role="switch"], [role="button"], button').forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      labels.push({
        label: node.getAttribute('aria-label') || (node.textContent || '').trim().slice(0, 8),
        role: node.getAttribute('role') || node.tagName,
        x: Math.round(rect.left + rect.width / 2),
        y: Math.round(rect.top + rect.height / 2),
        w: Math.round(rect.width)
      });
    });
    const at = (x, y) => {
      const node = document.elementFromPoint(x, y);
      if (!node) return null;
      const chain = [];
      let cursor = node;
      for (let depth = 0; depth < 4 && cursor; depth += 1) {
        chain.push(cursor.tagName + '[' + (cursor.getAttribute('role') || '') + '|' + (cursor.getAttribute('aria-label') || '') + ']');
        cursor = cursor.parentElement;
      }
      return chain;
    };
    report({
      event: 'native',
      step: 'page-controls',
      total: labels.length,
      labels: labels.slice(-10),
      right: at(1160, 709),
      left: at(1096, 709)
    });
  }

  function watchKeyboard() {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && settings.isOpen()) {
        settings.close();
        event.stopPropagation();
        return;
      }
      if (event.key === 'Escape' && overlay.isOpen()) {
        overlay.close();
        event.stopPropagation();
        return;
      }
      const combo = (event.ctrlKey || event.metaKey) && (event.altKey || event.shiftKey);
      if (combo && (event.key === 'l' || event.key === 'L')) {
        event.preventDefault();
        injectStyles();
        overlay.toggle();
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

  /**
   * The client opens its own full-screen player page when the playbar's song
   * block is clicked, and this build exposes no hook to replace that. So the
   * click is claimed in the capture phase and routed to the lyric view instead.
   *
   * The block is the left part of the bottom playbar band: it starts at the
   * window edge and ends before the like/comment buttons at x?205. Matching on
   * the element's own text keeps the buttons (siblings, further right) out.
   */
  function watchPlaybar() {
    const onPointer = (event) => {
      if (event.button !== 0 || event.defaultPrevented) return;
      if (!isSongInfoClick(event)) return;
      report({ event: 'playbar-click' });
      event.preventDefault();
      event.stopPropagation();
      if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
      injectStyles();
      overlay.open();
    };
    document.addEventListener('click', onPointer, true);
  }

  function isSongInfoClick(event) {
    const height = window.innerHeight;
    const width = window.innerWidth;
    if (!(event.clientY >= height - 100)) return false;
    const name = bridge.song && bridge.song.name ? bridge.song.name : '';
    const limit = Math.min(220, Math.max(160, width * 0.18));
    let node = event.target;
    for (let depth = 0; node && node !== document.body && depth < 14; depth += 1) {
      const rect = node.getBoundingClientRect();
      if (rect.height >= 8 && rect.left < limit && rect.right <= limit + 120 && rect.bottom > height - 100) {
        if (!name || String(node.textContent || '').indexOf(name) >= 0) return true;
      }
      node = node.parentElement;
    }
    return false;
  }
}

function temporaryDomProbe() {
  let dumped = false;
  setInterval(function () {
    if (dumped) return;
    const host = document.querySelector('.amll-player');
    if (!host) return;
    const first = host.querySelector('*');
    if (!first) return;
    dumped = true;
    const rows = [];
    const walk = function (node, depth) {
      if (rows.length > 44 || depth > 4) return;
      const rect = node.getBoundingClientRect();
      const style = getComputedStyle(node);
      rows.push([
        depth,
        node.tagName,
        String(node.className || '').slice(0, 34),
        [Math.round(rect.left), Math.round(rect.top), Math.round(rect.width), Math.round(rect.height)],
        style.transform === 'none' ? '' : style.transform.slice(0, 26),
        style.filter === 'none' ? '' : style.filter.slice(0, 26),
        style.opacity,
        String(node.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 10)
      ]);
      const kids = node.children;
      for (let i = 0; i < kids.length; i += 1) walk(kids[i], depth + 1);
    };
    walk(host, 0);
    window.__amllDiag({ event: 'dom', nodes: rows.length, rows: rows });
  }, 1200);
}

function injectStyles() {
  if (document.getElementById('amll-lyrics-style')) return;
  const style = document.createElement('style');
  style.id = 'amll-lyrics-style';
  style.textContent = amllStyles + '\n' + styles;
  (document.head || document.documentElement).appendChild(style);
}

/** Wait for a body rather than for `load`: the script runs before either. */
// Uncaught errors are otherwise invisible: the renderer console is not readable
// from outside, so they go into the same diag file as everything else.
function watchErrors(report) {
  window.addEventListener('error', (event) => {
    // ResizeObserver loops are a rendering detail, not a plugin fault, and they
    // arrive often enough to push everything else out of the diag file.
    if (String(event && event.message).indexOf('ResizeObserver') >= 0) return;
    report({
      event: 'error',
      message: String((event && event.message) || ''),
      source: String((event && event.filename) || '').slice(-40),
      line: event && event.lineno,
      stack: String((event && event.error && event.error.stack) || '').slice(0, 300)
    });
  });
  window.addEventListener('unhandledrejection', (event) => {
    const reason = event && event.reason;
    const message = String((reason && reason.message) || reason || '').slice(0, 200);
    // The client rejects plenty of its own internal promises; only our own
    // failures are worth keeping.
    if (!message || message === '[object Object]') return;
    report({ event: 'rejection', message });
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
// Events are accumulated in-page: the diag file can only be overwritten (not
// appended), and a single "latest event" hid which stage actually stalled.
const diagEvents = [];

function report(payload) {
  diagEvents.push({ ms: Math.round(performance.now()), ...payload });
  if (diagEvents.length > 80) diagEvents.shift();
  writeDiag('amll-diag.txt', JSON.stringify(diagEvents));
}

/**
 * Diagnostics go through the framework's own fs bridge: the localhost HTTP route
 * is subject to fetch rewrites and connection races, and a diagnostic that
 * silently fails is worse than none.
 */
let writeQueue = Promise.resolve();

function writeDiag(fileName, text) {
  // Writes are serialised: the diag file only ever holds the latest event, and
  // two reports resolving out of order used to hide the interesting one.
  writeQueue = writeQueue
    .then(() => dataPath())
    .then((base) => writeAt(base, fileName, text))
    .catch(() => {});
  return writeQueue;
}

function writeAt(base, fileName, text) {
  if (!base) return;
  const target = base.replace(/[\\/]+$/, '') + '/' + fileName;
  const api = window.betterncm;
  // fs.writeFileText overwrites in place instead of truncating, so a shorter
  // payload leaves the tail of the previous one behind. Padding keeps the file
  // parseable and always fully replaced.
  const payload = text.length < 8192 ? text + ' '.repeat(8192 - text.length) : text;
  try {
    if (api && api.fs && typeof api.fs.writeFileText === 'function') {
      api.fs.writeFileText(target, payload);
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
      body: payload
    });
  } catch (error) {
    /* diagnostics must never break the plugin */
  }
}
