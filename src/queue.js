/**
 * The client's play queue.
 *
 * 3.x keeps the queue in its dvа/redux store (`state.playingList.curPlayingList`),
 * and the store is not exposed anywhere reachable from a plugin: it is created in
 * a module closure and handed to react-redux's `<Provider>`. What *is* reachable
 * is the fiber tree — the root container carries `__reactContainer$…`, and walking
 * it down to the provider yields the store object itself. From there the queue is
 * plain state, and `store.subscribe` gives change events for free.
 */

let cachedStore = null;

function fiberRoots() {
  const roots = [];
  const nodes = document.querySelectorAll('body *');
  for (let index = 0; index < nodes.length; index += 1) {
    const node = nodes[index];
    const key = Object.keys(node).filter((name) => /^__reactContainer/.test(name))[0];
    if (key) roots.push(node[key]);
  }
  return roots;
}

function isStore(value) {
  return Boolean(value) && typeof value.getState === 'function' && typeof value.dispatch === 'function';
}

function findStore() {
  for (const root of fiberRoots()) {
    const stack = [root];
    let visited = 0;
    while (stack.length && visited < 60000) {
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

/** The client's redux store, re-located when the page swaps its tree. */
export function getStore() {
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
  if (!Array.isArray(list)) return String(track.artist || '');
  return list
    .map((artist) => (artist && (artist.name || artist.nickname)) || '')
    .filter(Boolean)
    .join(' / ');
}

function coverOf(track) {
  const album = track.album || track.al || {};
  return album.picUrl || album.blurPicUrl || track.picUrl || track.cover || '';
}

function normalize(entry) {
  const track = (entry && entry.track) || entry || {};
  return {
    id: track.id,
    name: track.name || '',
    artist: artistsOf(track),
    album: (track.album && track.album.name) || '',
    duration: track.duration || track.dt || 0,
    cover: coverOf(track),
    entry
  };
}

/** The queue in play order, matching `state.playingList.curPlayingList`. */
export function getQueue() {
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

/** Index of the track currently playing, or -1. */
export function getCurrentIndex(currentId) {
  const store = getStore();
  if (!store) return -1;
  let state;
  try {
    state = store.getState();
  } catch (error) {
    return -1;
  }
  const id = currentId || (state.playing && state.playing.curPlaying && state.playing.curPlaying.id);
  if (!id) return -1;
  const entries = (state.playingList && state.playingList.curPlayingList) || [];
  return entries.findIndex((entry) => {
    const track = (entry && entry.track) || entry || {};
    return String(track.id) === String(id);
  });
}

let lastError = null;

export function getLastError() {
  return lastError;
}

/** Play one queue entry through the client's own action. */
export function playQueueItem(index) {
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
      type: 'playing/playOneTrackInPlayingList',
      payload: { item, flag: 0, switchType: 'call', triggerScene: 'playingList' }
    });
  } catch (error) {
    lastError = String((error && error.message) || error);
    return false;
  }
  return true;
}

/** Notified on every store change; returns an unsubscribe function. */
export function subscribe(listener) {
  const store = getStore();
  if (!store) return () => {};
  try {
    return store.subscribe(listener);
  } catch (error) {
    return () => {};
  }
}
