// Loads the AMLL Player UI bundle.
//
// It is shipped next to the plugin and evaluated on demand, not bundled into
// startup_script.js: evaluating that module graph while the document is still
// being created kills the renderer (see tools/README.md), while the same code
// read as text and evaluated once the client is up mounts without a problem.

const BUNDLE_NAME = 'amll-ui.bundle.js';

function report(step, path, tookMs, length, error) {
  if (typeof window.__amllDiag === 'function') {
    window.__amllDiag({ event: 'loader', step, path, tookMs, length, error: error || null });
  }
}

// The plugin runtime directory, plus a couple of fallbacks: getDataPath() is a
// promise in this build and its exact tail differs between installer versions.
const RELATIVE_DIRS = ['plugins_runtime/amll-lyrics', 'plugins/amll-lyrics'];

// betterncm.fs.readFileText occasionally never settles on this build, so every
// read is bounded - a stuck promise here is what left the view on "loading".
const READ_TIMEOUT = 5000;

function withTimeout(promise, ms, label) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(label + ' timed out after ' + ms + 'ms')), ms);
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

const FALLBACK_PATHS = [];

let pending = null;

async function resolveBase() {
  try {
    const api = window.betterncm && window.betterncm.app;
    if (!api || typeof api.getDataPath !== 'function') return '';
    const path = await api.getDataPath();
    return path ? String(path).replace(/[\\/]+$/, '') : '';
  } catch (error) {
    return '';
  }
}

async function readSource() {
  const fs = window.betterncm && window.betterncm.fs;
  if (!fs || typeof fs.readFileText !== 'function') throw new Error('betterncm.fs is unavailable');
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
      report('read-start', path, 0, 0);
      const source = await withTimeout(Promise.resolve(fs.readFileText(path)), READ_TIMEOUT, 'read');
      report('read-done', path, Date.now() - startedAt, typeof source === 'string' ? source.length : -1);
      report('read', path, Date.now() - startedAt, typeof source === 'string' ? source.length : -1);
      if (typeof source === 'string' && source.length > 1024) return source;
      failures.push(`${path}: ${String(source).slice(0, 40)}`);
    } catch (error) {
      report('read-failed', path, Date.now() - startedAt, -1, (error && error.message) || String(error));
      failures.push(`${path}: ${(error && error.message) || error}`);
    }
  }
  throw new Error('AMLL bundle not found (' + failures.slice(0, 3).join('; ') + ')');
}

/** @returns {Promise<{ mount: Function, set: Function, css: string[] }>} */
export function loadAmll() {
  if (window.__AMLL_UI && window.__AMLL_UI.mount) return Promise.resolve(window.__AMLL_UI);
  if (pending) return pending;
  pending = readSource()
    .then((source) => {
      // eslint-disable-next-line no-new-func
      const startedAt = Date.now();
      // eslint-disable-next-line no-new-func
      new Function(source)();
      report('evaluated', '', Date.now() - startedAt, source.length);
      if (!window.__AMLL_UI || !window.__AMLL_UI.mount) {
        throw new Error('bundle did not expose the AMLL Player UI');
      }
      return window.__AMLL_UI;
    })
    .catch((error) => {
      pending = null;
      throw error;
    });
  return pending;
}
