// The plugin's settings page.
//
// There is no native settings surface for BetterNCM plugins in this build (the
// plugin market page is native and knows nothing about plugin options), so the
// page is ours. Layout follows AMLL Player: a section list on the left, and rows
// that keep the label and its description on the left with the control on the
// right. Colours follow the client's own settings pages instead of AMLL's dark
// theme, because the page sits on top of the client's white shell.
//
// Values are plain JSON next to the diag file and are applied live.

const FILE_NAME = 'amll-lyrics-settings.json';

export const DEFAULTS = {
  size: 'medium',
  background: 'mesh',
  bgFps: 60,
  bgScale: 1,
  bgStatic: 'off',
  animSpeed: 'normal',
  blur: 'on',
  scale: 'on',
  spring: 'on',
  wordFade: 0.5,
  translation: 'on',
  roman: 'on',
  showName: 'on',
  showArtist: 'on',
  showAlbum: 'off',
  showVolume: 'on',
  showControls: 'on'
};

const RENDERER_IDS = ['mesh', 'pixi', 'titanium', 'css-bg'];

const SECTIONS = [
  {
    id: 'lyric',
    title: '歌词样式',
    items: [
      {
        type: 'select',
        key: 'size',
        label: '歌词字体大小',
        hint: 'AMLL 的字号档位，随窗口大小自动缩放',
        options: [
          ['small', '小'],
          ['medium', '中'],
          ['large', '大'],
          ['huge', '极大']
        ]
      },
      {
        type: 'switch',
        key: 'blur',
        label: '启用歌词模糊效果',
        hint: '对性能影响较高，卡顿时可以关闭'
      },
      {
        type: 'switch',
        key: 'scale',
        label: '启用歌词缩放效果',
        hint: '非当前歌词行会略微缩小'
      },
      {
        type: 'switch',
        key: 'spring',
        label: '启用歌词行弹簧动画',
        hint: '对性能影响较高，关闭后切换更直接'
      },
      {
        type: 'range',
        key: 'wordFade',
        label: '逐词渐变宽度',
        hint: '0 为关闭渐变，0.5 接近 Apple Music',
        min: 0,
        max: 1,
        step: 0.05
      },
      {
        type: 'switch',
        key: 'translation',
        label: '显示翻译歌词',
        hint: '有翻译时显示在原文下方'
      },
      {
        type: 'switch',
        key: 'roman',
        label: '显示音译歌词',
        hint: '有音译时显示在原文下方'
      }
    ]
  },
  {
    id: 'background',
    title: '背景',
    items: [
      {
        type: 'select',
        key: 'background',
        label: '背景渲染器',
        hint: '和 AMLL Player 的设置页一致，缺省是网格渐变',
        options: [
          ['mesh', '网格渐变'],
          ['pixi', 'PixiJS 流动'],
          ['titanium', '钛金属流沙'],
          ['css-bg', 'CSS 背景']
        ]
      },
      {
        type: 'range',
        key: 'bgFps',
        label: '背景最高帧数',
        hint: 'AMLL 的 lyricBackgroundFPS，越高越吃 CPU',
        min: 1,
        max: 120,
        step: 1
      },
      {
        type: 'range',
        key: 'bgScale',
        label: '背景渲染倍率',
        hint: 'AMLL 的 lyricBackgroundRenderScale，越低越省',
        min: 0.25,
        max: 1.5,
        step: 0.05
      },
      {
        type: 'switch',
        key: 'bgStatic',
        label: '背景静态模式',
        hint: '只在切歌时更新背景，卡顿时可以打开'
      }
    ]
  },
  {
    id: 'motion',
    title: '动画',
    items: [
      {
        type: 'select',
        key: 'animSpeed',
        label: '动画速度',
        hint: '歌词页升起／收起、播放列表、设置页的过渡时长',
        options: [
          ['slow', '慢（1.6 倍时长）'],
          ['normal', '正常'],
          ['fast', '快（0.6 倍时长）']
        ]
      }
    ]
  },
  {
    id: 'info',
    title: '歌曲信息',
    items: [
      { type: 'switch', key: 'showName', label: '显示歌曲名称' },
      { type: 'switch', key: 'showArtist', label: '显示歌曲作者' },
      { type: 'switch', key: 'showAlbum', label: '显示专辑名称' },
      { type: 'switch', key: 'showVolume', label: '显示音量控制' },
      { type: 'switch', key: 'showControls', label: '显示底部播放控制' }
    ]
  },
  { id: 'about', title: '关于', about: true }
];

function el(tag, className, parent) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (parent) parent.appendChild(node);
  return node;
}

function isOn(value) {
  return value === true || value === 'on';
}

export function createSettings(options) {
  const { onApply, onDiagnostic, resolvePath, version } = options || {};

  let values = { ...DEFAULTS };
  let root = null;
  let bodyNode = null;
  let titleNode = null;
  let activeSection = SECTIONS[0].id;
  let writeQueue = Promise.resolve();
  let loaded = false;

  function notify(reason) {
    if (typeof onApply === 'function') onApply({ ...values }, reason || 'change');
  }

  function persist() {
    if (typeof resolvePath !== 'function') return;
    const text = JSON.stringify(values);
    // fs.writeFileText overwrites in place, so pad to a fixed width - a shorter
    // payload would otherwise leave the tail of the previous one behind.
    const payload = text.length < 1024 ? text + ' '.repeat(1024 - text.length) : text;
    writeQueue = writeQueue
      .then(() => resolvePath(FILE_NAME))
      .then((path) => {
        const api = window.betterncm;
        if (path && api && api.fs && typeof api.fs.writeFileText === 'function') {
          api.fs.writeFileText(path, payload);
        }
      })
      .catch(() => {});
  }

  function read() {
    if (loaded || typeof resolvePath !== 'function') return Promise.resolve(values);
    loaded = true;
    return resolvePath(FILE_NAME)
      .then((path) => {
        const api = window.betterncm;
        if (!path || !api || !api.fs || typeof api.fs.readFileText !== 'function') return null;
        return api.fs.readFileText(path);
      })
      .then((text) => {
        if (typeof text !== 'string') {
          if (onDiagnostic) onDiagnostic({ event: 'settings', step: 'defaults' });
          return null;
        }
        const start = text.indexOf('{');
        if (start < 0) {
          if (onDiagnostic) onDiagnostic({ event: 'settings', step: 'defaults' });
          return null;
        }
        const parsed = JSON.parse(text.slice(start));
        const next = { ...DEFAULTS };
        for (const key of Object.keys(DEFAULTS)) {
          if (typeof DEFAULTS[key] === 'number') {
            if (typeof parsed[key] === 'number' && isFinite(parsed[key])) next[key] = parsed[key];
          } else if (typeof parsed[key] === 'string') {
            next[key] = parsed[key];
          }
        }
        values = next;
        // Older builds offered a renderer AMLL Player does not have; fall back to
        // the library's own default instead of passing an unknown id through.
        if (!RENDERER_IDS.includes(values.background)) values.background = 'mesh';
        if (onDiagnostic) onDiagnostic({ event: 'settings', step: 'loaded', values });
        notify('load');
        return values;
      })
      .catch((error) => {
        if (onDiagnostic) {
          onDiagnostic({
            event: 'settings',
            step: 'load-failed',
            error: String((error && error.message) || error)
          });
        }
        return null;
      });
  }

  function set(key, value) {
    if (values[key] === value) return;
    values = { ...values, [key]: value };
    paint();
    notify('change');
    persist();
    if (onDiagnostic) onDiagnostic({ event: 'settings', step: 'set', key, value });
  }

  // --- controls -----------------------------------------------------------

  function buildSelect(item) {
    const segment = el('div', 'amll-seg');
    segment.setAttribute('role', 'radiogroup');
    segment.setAttribute('aria-label', item.label);
    for (const [value, text] of item.options) {
      const button = el('button', 'amll-seg-btn', segment);
      button.type = 'button';
      button.setAttribute('role', 'radio');
      button.setAttribute('data-key', item.key);
      button.setAttribute('data-value', value);
      button.textContent = text;
      button.addEventListener('click', () => set(item.key, value));
    }
    return segment;
  }

  function buildSwitch(item) {
    const button = el('button', 'amll-switch');
    button.type = 'button';
    button.setAttribute('role', 'switch');
    button.setAttribute('data-key', item.key);
    button.setAttribute('aria-label', item.label);
    el('span', 'amll-switch-knob', button);
    button.addEventListener('click', () => set(item.key, isOn(values[item.key]) ? 'off' : 'on'));
    return button;
  }

  function buildRange(item) {
    const wrap = el('div', 'amll-setting-control');
    const input = el('input', 'amll-range', wrap);
    input.type = 'range';
    input.min = String(item.min);
    input.max = String(item.max);
    input.step = String(item.step);
    input.setAttribute('data-key', item.key);
    input.setAttribute('aria-label', item.label);
    const readout = el('span', 'amll-range-value', wrap);
    readout.setAttribute('data-readout', item.key);
    input.addEventListener('input', () => set(item.key, Number(input.value)));
    return wrap;
  }

  function buildAbout() {
    const wrap = el('div', 'amll-about');
    const name = el('div', 'amll-about-name', wrap);
    name.textContent = 'AMLL Lyrics';
    const lines = [
      ['版本', version || '0.2.0'],
      ['渲染', 'Apple Music-like Lyrics · AMLL Player 的歌词页'],
      ['歌词', '网易云逐词歌词（YRC），失败时退回逐行歌词'],
      ['播放状态', 'InfLink 插件'],
      ['快捷键', 'Esc 关闭 · Ctrl/⌘ + Alt/Shift + L 开关歌词页'],
      ['入口', '右下角按钮 · 播放栏歌曲信息 · 歌词页设置图标']
    ];
    for (const pair of lines) {
      const line = el('div', 'amll-about-line', wrap);
      line.textContent = pair[0] + '：' + pair[1];
    }
    const link = el('a', 'amll-about-line amll-about-link', wrap);
    link.href = 'https://github.com/yuzh0816/amll-lyrics';
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = 'github.com/yuzh0816/amll-lyrics';
    return wrap;
  }

  // --- page ---------------------------------------------------------------

  function build() {
    root = el('div', 'amll-settings');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', '歌词设置');
    root.setAttribute('aria-hidden', 'true');

    const page = el('div', 'amll-settings-page', root);

    const nav = el('aside', 'amll-settings-nav', page);
    const navTitle = el('div', 'amll-nav-title', nav);
    navTitle.textContent = '设置';
    for (const section of SECTIONS) {
      const button = el('button', 'amll-nav-item', nav);
      button.type = 'button';
      button.setAttribute('data-section', section.id);
      button.textContent = section.title;
      button.addEventListener('click', () => showSection(section.id));
    }

    const main = el('main', 'amll-settings-main', page);
    const head = el('header', 'amll-settings-head', main);
    titleNode = el('h2', 'amll-settings-title', head);
    const closeButton = el('button', 'amll-settings-close', head);
    closeButton.type = 'button';
    closeButton.title = '关闭（Esc）';
    closeButton.innerHTML =
      '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' +
      '<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round"/></svg>';
    closeButton.addEventListener('click', close);

    bodyNode = el('div', 'amll-settings-body', main);

    document.body.appendChild(root);
    showSection(activeSection);
  }

  function showSection(id) {
    activeSection = id;
    const section = SECTIONS.filter((item) => item.id === id)[0] || SECTIONS[0];
    if (titleNode) titleNode.textContent = section.title;
    for (const button of root.querySelectorAll('.amll-nav-item')) {
      button.classList.toggle('is-on', button.getAttribute('data-section') === section.id);
    }
    if (!bodyNode) return;
    bodyNode.innerHTML = '';
    if (section.about) {
      bodyNode.appendChild(buildAbout());
      return;
    }
    for (const item of section.items) {
      const row = el('div', 'amll-setting', bodyNode);
      const text = el('div', 'amll-setting-text', row);
      const label = el('span', 'amll-setting-label', text);
      label.textContent = item.label;
      if (item.hint) {
        const hint = el('span', 'amll-setting-hint', text);
        hint.textContent = item.hint;
      }
      if (item.type === 'select') {
        row.appendChild(buildSelect(item));
      } else if (item.type === 'switch') {
        const control = el('div', 'amll-setting-control', row);
        control.appendChild(buildSwitch(item));
      } else if (item.type === 'range') {
        row.appendChild(buildRange(item));
      }
    }
    paint();
  }

  function paint() {
    if (!root) return;
    for (const button of root.querySelectorAll('.amll-seg-btn')) {
      const on = values[button.getAttribute('data-key')] === button.getAttribute('data-value');
      button.classList.toggle('is-on', on);
      button.setAttribute('aria-checked', on ? 'true' : 'false');
    }
    for (const button of root.querySelectorAll('.amll-switch')) {
      const on = isOn(values[button.getAttribute('data-key')]);
      button.classList.toggle('is-on', on);
      button.setAttribute('aria-checked', on ? 'true' : 'false');
    }
    for (const input of root.querySelectorAll('.amll-range')) {
      const key = input.getAttribute('data-key');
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
    if (onDiagnostic) onDiagnostic({ event: 'settings', step: 'open-start' });
    if (!root) build();
    // The manager page can hold this same node while its plugin row is selected;
    // opening the overlay takes it back.
    if (root.parentElement !== document.body) {
      document.body.appendChild(root);
      root.classList.remove('amll-settings-docked');
    }
    clearTimeout(closeTimer);
    root.classList.add('amll-settings-open');
    requestAnimationFrame(() => root && root.classList.add('amll-settings-shown'));
    root.setAttribute('aria-hidden', 'false');
    paint();
    if (onDiagnostic) onDiagnostic({ event: 'settings', step: 'open' });
  }

  /**
   * Renders the same page inside the plugin manager: no overlay chrome, no close
   * button, and the pane owns the scrolling. Returns the node the manager inserts.
   *
   * There is one page, not two, so the manager's pane and the player's overlay
   * take turns holding it: opening the overlay moves the node to <body>, and the
   * watcher below puts it back once the overlay is done and the pane is on screen
   * again - otherwise the pane would be left with an empty host.
   */
  let dockedHost = null;
  let dockedWatch = 0;

  function mountDocked() {
    if (!root) build();
    if (!dockedHost) {
      dockedHost = el('div', 'amll-config-host');
      dockedWatch = setInterval(() => {
        if (!dockedHost || !dockedHost.isConnected) return;
        if (root.parentElement === dockedHost) return;
        // The overlay is open and owns the node; leave it be until it closes.
        if (root.classList.contains('amll-settings-open') && !root.classList.contains('amll-settings-docked')) return;
        dockInto(dockedHost);
      }, 800);
    }
    dockInto(dockedHost);
    return dockedHost;
  }

  function dockInto(host) {
    host.appendChild(root);
    root.classList.remove('amll-settings-shown');
    root.classList.add('amll-settings-docked', 'amll-settings-open');
    root.setAttribute('aria-hidden', 'false');
    read().then(() => paint());
    paint();
    if (onDiagnostic) onDiagnostic({ event: 'settings', step: 'docked' });
  }

  function close() {
    if (!root || !root.classList.contains('amll-settings-open')) return;
    root.classList.remove('amll-settings-shown');
    root.setAttribute('aria-hidden', 'true');
    const node = root;
    closeTimer = setTimeout(() => node.classList.remove('amll-settings-open'), 220);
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
      if (root && root.classList.contains('amll-settings-open')) close();
      else open();
    },
    set,
    isOpen() {
      return Boolean(root && root.classList.contains('amll-settings-open'));
    }
  };
}
