// AMLL Player's own lyric page, mounted from the plugin.
//
// The page itself is `PrebuiltLyricPlayer` from @applemusic-like-lyrics/react-full
// - the component AMLL Player renders for its lyric view, including the cover,
// the track info, the transport, the progress bar and the lyric player. None of
// that chrome is reimplemented here: the plugin only feeds it state through the
// library's own jotai atoms and reads its callbacks.
//
// React 19 is bundled, which is what react-full expects; the entry installs the
// few newer builtins react-dom touches that CEF 91 predates.

import React from 'react';
import { createRoot } from 'react-dom/client';
import { getDefaultStore } from 'jotai';
import * as amll from '@applemusic-like-lyrics/react-full';
// Compiled down for CEF 91 by scripts/flatten-css.mjs (nesting + Media Queries 4).
import frameworkCss from '../vendor/amll-react-full.css';
import coreCss from '../vendor/amll-core.css';

// --- CEF 91 shims ---------------------------------------------------------

if (typeof Array.prototype.at !== 'function') {
  // eslint-disable-next-line no-extend-native
  Array.prototype.at = function at(index) {
    const length = this.length >>> 0;
    let position = Math.trunc(index) || 0;
    if (position < 0) position += length;
    return position < 0 || position >= length ? undefined : this[position];
  };
}
if (typeof Object.hasOwn !== 'function') {
  Object.hasOwn = function hasOwn(target, key) {
    return Object.prototype.hasOwnProperty.call(target, key);
  };
}
if (typeof structuredClone !== 'function') {
  // react-full ships @ungap/structured-clone for exactly this case; a shallow
  // fallback keeps the atom updates safe if it is ever bypassed.
  window.structuredClone = function structuredCloneShim(value) {
    return value && typeof value === 'object' ? JSON.parse(JSON.stringify(value)) : value;
  };
}

const store = getDefaultStore();
const { PrebuiltLyricPlayer } = amll;

// --- atom access ----------------------------------------------------------

const ATOMS = {};
for (const name of Object.keys(amll)) {
  if (name.slice(-4) === 'Atom') ATOMS[name] = amll[name];
}

let reactRoot = null;
let host = null;
// The library draws the queue button at the bottom right and reports the toggle
// back here; the panel itself belongs to the plugin.
let playlistOpened = false;
let playlistListener = null;

function render() {
  if (!reactRoot) return;
  reactRoot.render(
    React.createElement(PrebuiltLyricPlayer, {
      id: 'amll-prebuilt-player',
      style: { width: '100%', height: '100%' },
      playlistOpened,
      playlistControls: 'amll-playlist-panel',
      playlistButtonLabel: '播放列表',
      onPlaylistOpenedChange(next) {
        playlistOpened = Boolean(next);
        if (playlistListener) playlistListener(playlistOpened);
        render();
      }
    })
  );
}

function mount(node) {
  if (reactRoot) return reactRoot;
  host = node;
  reactRoot = createRoot(node);
  render();
  return reactRoot;
}

/** Drive the queue button's own state, e.g. when the panel closes itself. */
function setPlaylistOpened(value) {
  const next = Boolean(value);
  if (next === playlistOpened) return;
  playlistOpened = next;
  render();
}

function onPlaylistChange(handler) {
  playlistListener = handler;
}

/** Write any subset of the library's atoms: { musicNameAtom: '...' }. */
function set(updates) {
  for (const name of Object.keys(updates)) {
    const atom = ATOMS[name];
    if (!atom) continue;
    store.set(atom, updates[name]);
  }
}

/** Register a callback atom, e.g. onPlayOrResumeAtom. */
function on(name, handler) {
  const atom = ATOMS[name];
  if (!atom) return;
  const current = store.get(atom);
  store.set(atom, { ...(current || {}), onEmit: handler });
}

window.__AMLL_UI = {
  css: [coreCss, frameworkCss],
  mount,
  set,
  on,
  setPlaylistOpened,
  onPlaylistChange,
  atoms: ATOMS,
  dispose() {
    if (reactRoot) {
      reactRoot.unmount();
      reactRoot = null;
    }
    if (host) host.innerHTML = '';
  }
};
