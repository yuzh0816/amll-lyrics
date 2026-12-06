// Loads the AMLL core bundle.
//
// It is shipped next to the plugin and evaluated on demand, not bundled into
// startup_script.js: evaluating that module graph while the document is still
// being created kills the renderer (see tools/README.md), while the same code
// read as text and evaluated once the client is up mounts without a problem.

const BUNDLE_NAME = 'amll-core.bundle.js';

// The plugin runtime directory, plus a couple of fallbacks: getDataPath() is a
// promise in this build and its exact tail differs between installer versions.
const RELATIVE_DIRS = [
  'plugins_runtime/amll-lyrics',
  'plugins/amll-lyrics',
  'plugins_runtime/BnCompat/../amll-lyrics'
];

const FALLBACK_PATHS = ['C:/betterncm/' + BUNDLE_NAME];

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
    try {
      const source = await fs.readFileText(path);
      if (typeof source === 'string' && source.length > 1024) return source;
      failures.push(`${path}: ${String(source).slice(0, 40)}`);
    } catch (error) {
      failures.push(`${path}: ${(error && error.message) || error}`);
    }
  }
  throw new Error('AMLL bundle not found (' + failures.slice(0, 3).join('; ') + ')');
}

/** @returns {Promise<{ LyricPlayer: Function, css: string }>} */
export function loadAmll() {
  if (window.__AMLL && window.__AMLL.LyricPlayer) return Promise.resolve(window.__AMLL);
  if (pending) return pending;
  pending = readSource()
    .then((source) => {
      // eslint-disable-next-line no-new-func
      new Function(source)();
      if (!window.__AMLL || !window.__AMLL.LyricPlayer) throw new Error('bundle did not expose LyricPlayer');
      return window.__AMLL;
    })
    .catch((error) => {
      pending = null;
      throw error;
    });
  return pending;
}
