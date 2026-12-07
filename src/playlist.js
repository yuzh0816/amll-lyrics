/**
 * The play queue panel.
 *
 * AMLL Player opens its queue from the list button at the bottom right of the
 * lyric page. The library already renders that button and reports the toggle
 * through `onPlaylistOpenedChange`, so this module only draws the panel itself:
 * the rows come from the client's own queue (src/queue.js), and a row click hands
 * the track back to the client to play.
 */

import { getQueue, getCurrentIndex, playQueueItem, subscribe } from './queue.js';

function formatDuration(ms) {
  const total = Math.max(0, Math.round((ms || 0) / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return minutes + ':' + String(seconds).padStart(2, '0');
}

export function createPlaylist(options) {
  const { onDiagnostic, onClose } = options || {};

  const root = document.createElement('div');
  root.className = 'amll-playlist';
  root.id = 'amll-playlist-panel';

  const head = document.createElement('div');
  head.className = 'amll-playlist-head';
  const heading = document.createElement('div');
  heading.className = 'amll-playlist-heading';
  const title = document.createElement('span');
  title.className = 'amll-playlist-title';
  title.textContent = '播放列表';
  const count = document.createElement('span');
  count.className = 'amll-playlist-count';
  heading.appendChild(title);
  heading.appendChild(count);
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'amll-playlist-close';
  close.setAttribute('aria-label', '关闭播放列表');
  close.textContent = '×';
  close.addEventListener('click', () => {
    setOpen(false, 'close-button');
    if (onClose) onClose();
  });
  head.appendChild(heading);
  head.appendChild(close);

  const body = document.createElement('div');
  body.className = 'amll-playlist-body';

  root.appendChild(head);
  root.appendChild(body);

  let opened = false;
  let rows = [];
  let currentId = '';
  let refreshTimer = 0;
  // Subscribed from the start so the rows are already built by the time the panel is
  // opened: a list of a few hundred rows laid out during the first animation frame is
  // what made the panel appear instead of slide.
  let unsubscribe = subscribe(schedule);
  let built = '';

  function report(payload) {
    if (typeof onDiagnostic === 'function') onDiagnostic(payload);
  }

  function build(list) {
    rows = list;
    body.textContent = '';
    count.textContent = list.length ? list.length + ' 首' : '';
    const current = getCurrentIndex(currentId || undefined);
    list.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'amll-playlist-row';
      if (current === index) row.classList.add('amll-playlist-row-active');

      const indexCell = document.createElement('span');
      indexCell.className = 'amll-playlist-index';
      indexCell.textContent = String(index + 1);

      const text = document.createElement('div');
      text.className = 'amll-playlist-text';
      const name = document.createElement('div');
      name.className = 'amll-playlist-name';
      name.textContent = item.name;
      const artist = document.createElement('div');
      artist.className = 'amll-playlist-artist';
      artist.textContent = item.artist || item.album || '';
      text.appendChild(name);
      text.appendChild(artist);

      const time = document.createElement('span');
      time.className = 'amll-playlist-time';
      time.textContent = formatDuration(item.duration);

      row.appendChild(indexCell);
      row.appendChild(text);
      row.appendChild(time);
      row.addEventListener('click', () => {
        const played = playQueueItem(index);
        report({ event: 'playlist', step: 'play', index, played, name: item.name });
        if (played) {
          setTimeout(refresh, 260);
          setTimeout(refresh, 900);
        }
      });
      body.appendChild(row);
    });
    const activeRow = body.querySelector('.amll-playlist-row-active');
    if (activeRow) {
      // Positioned directly: scrollIntoView would also scroll the page behind, and
      // running it while the panel slides made the list look like it jumped once
      // the rows were built.
      const target = activeRow.offsetTop - (body.clientHeight - activeRow.offsetHeight) / 2;
      body.scrollTop = Math.max(0, target);
    }
  }

  function signature(list) {
    return list.length + '|' + list.map((item) => item.id).join(',');
  }

  function refresh() {
    refreshTimer = 0;
    const list = getQueue();
    const next = signature(list);
    if (next === built && body.children.length) {
      report({ event: 'playlist', step: 'build-skip', rows: list.length });
      return;
    }
    built = next;
    const started = performance.now();
    build(list);
    report({
      event: 'playlist',
      step: 'build',
      tookMs: Math.round(performance.now() - started),
      rows: body.children.length
    });
  }

  function schedule() {
    if (refreshTimer) return;
    // The client fires a few queue notifications around a track change; rebuilding
    // 30 rows right then landed in the same frames as the switch itself.
    refreshTimer = setTimeout(refresh, 320);
  }

  function setOpen(next, reason) {
    const value = Boolean(next);
    if (value === opened) return;
    opened = value;
    root.classList.toggle('amll-playlist-open', value);
    if (value) {
      if (!unsubscribe) unsubscribe = subscribe(schedule);
      // Force a style flush so the transition starts from the off-screen state
      // even while the window is in the background (rAF is throttled there).
      void root.offsetWidth;
      root.classList.add('amll-playlist-shown');
      report({ event: 'playlist', step: 'open', cls: root.className });
      if (body.children.length) {
        // Rows are already there: only a background refresh is left.
        schedule();
      } else {
        // Nothing built yet. Lay the rows out on the next frame so the first painted
        // frame is the panel sliding in, not a long task while nothing has moved.
        requestAnimationFrame(() => {
          if (opened) refresh();
        });
      }
    } else {
      root.classList.remove('amll-playlist-shown');
      report({ event: 'playlist', step: 'close', reason: reason || 'unknown' });
    }
  }

  /** The page reports the current song, which is what highlights a row. */
  function setCurrent(songId) {
    const next = String(songId || '');
    if (next === currentId) return;
    currentId = next;
    const previous = body.querySelector('.amll-playlist-row-active');
    if (previous) previous.classList.remove('amll-playlist-row-active');
    const current = getCurrentIndex(currentId || undefined);
    const row = current >= 0 ? body.children[current] : null;
    if (row) row.classList.add('amll-playlist-row-active');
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
