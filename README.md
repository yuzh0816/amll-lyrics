# AMLL Lyrics

网易云音乐 3.1 的歌词页，界面直接复用 [AMLL Player](https://github.com/Steve-xmh/applemusic-like-lyrics) 的 `PrebuiltLyricPlayer` 组件树，
歌词渲染来自 [Apple Music-like Lyrics](https://amll.dev/)。
以 [BetterNCM](https://github.com/std-microblock/BetterNCM) 插件形式加载，配合 [NextNCM](https://github.com/yuzh0816/NextNCM) 在 3.1.23 客户端上使用。

![歌词页](docs/preview.png)

![播放列表](docs/playlist.png)

![设置页](docs/settings.png)

![背景设置](docs/settings-background.png)

## 功能

- 复用 AMLL Player 的整页布局：封面、歌曲信息、`⋯` 菜单、进度条、随机／上一首／播放／下一首／循环、音量
- 背景是 AMLL 自己的 `mesh` 渲染器（随封面流动的渐变），不是插件画的一张图
- 逐字歌词（YRC）与逐行歌词（LRC），带 Apple Music 的模糊、缩放与逐字高亮
- 翻译歌词、音译歌词
- 点击歌词行跳转到该行（歌词页打开时）
- 播放列表：右下角的队列按钮打开，行取自客户端自己的队列，点击任一行直接切歌
- 点击播放栏上的歌名／专辑区域打开，覆盖整个窗口（含底部播放栏）
- 封面上方的横线（AMLL 的 control thumb）关闭，`Esc` 也能关闭
- 页面顶部那一条和标题栏一样可以拖动窗口（用浏览器自己的 `-webkit-app-region`，拖动时窗口跟着走，页面的背景也一直画到顶边）
- `⋯` 打开设置页，所有选项实时写回 AMLL 的 atom 并持久化

## 安装

1. 确认已安装 [NextNCM](https://github.com/yuzh0816/NextNCM)（自带 BetterNCM 运行时）。
2. 安装 [InfLink](https://github.com/InfLink-rs/InfLink-rs) 插件：3.1.23 客户端的 BetterNCM 播放状态接口已经失效（见下文），当前歌曲、播放进度与播放控制都由 InfLink 提供。
3. 下载本仓库的 `plugins/amll-lyrics.plugin`，或自行构建（见下）。
4. 把 `amll-lyrics.plugin` 放进 `%LOCALAPPDATA%\BetternCM\plugins\`。
5. 重启网易云音乐。

没有安装 InfLink 时插件仍可打开，但取不到歌曲与进度，只会显示占位提示。

## 使用

| 操作 | 说明 |
| --- | --- |
| 点击播放栏歌名／专辑 | 打开歌词页 |
| 封面上方横线 | 关闭歌词页（AMLL Player 同款） |
| 点击歌词行 | 播放位置跳到该行 |
| 右下角队列按钮 | 打开／关闭播放列表 |
| 点击播放列表外的区域 | 关闭播放列表 |
| `⋯` | 打开歌词设置 |
| `Esc` | 关闭设置页／歌词页 |
| `Ctrl/⌘ + Alt/Shift + P` | 播放／暂停（走的是页面那个按钮的同一条路径） |
| `Ctrl/⌘ + Alt/Shift + L` | 备用快捷键（部分窗口状态下客户端会先吃掉组合键） |

设置项：歌词字号（小／中／大／极大）、模糊效果、缩放效果、弹簧动画、逐词渐变宽度、翻译、音译、歌名／歌手／专辑／音量／底部控制是否显示。
设置写在 `%LOCALAPPDATA%\BetternCM\amll-lyrics-settings.json`。

## 开发

```powershell
npm install
npm run build                        # 先编译 AMLL 的样式，再产出 dist/
powershell -File tools/install.ps1   # 打包并安装到 BetterNCM 插件目录
```

发布结构：`plugin/manifest.json` + `dist/*` 打成一个 zip，扩展名 `.plugin`，文件名必须是 manifest 里的 `slug`。

### 目录

```
src/main.js        注入入口：定位、播放栏劫持、快捷键、诊断输出
src/overlay.js     歌词页外壳：整页容器、打开／关闭过渡、播放状态同步
src/ui.js          AMLL 状态桥：把歌曲、歌词、播放位置与控件回调接到 AMLL
src/amll-ui.js     AMLL 打包入口：React 19 + PrebuiltLyricPlayer
src/settings.js    设置页
src/queue.js       播放队列：从客户端的 store 取队列、订阅变化、切歌
src/playlist.js    播放列表面板（AMLL 队列按钮打开）
src/player.js      播放状态桥：当前歌曲、进度、播放／暂停
src/lyrics.js      歌词接口：YRC/LRC 解析、翻译合并
src/amll-loader.js 运行时加载 AMLL 包
scripts/flatten-css.mjs  把 AMLL 的样式编译成 CEF 91 能解析的形式
vendor/            编译后的 AMLL 样式
```

### 五个必须知道的限制

1. **AMLL 不能打进 `startup_script.js`。** 客户端是 CEF 91，注入脚本在 document start 执行；在那时求值 AMLL 的模块图会让渲染进程直接崩溃（BetterNCM Crashed）。因此 AMLL 单独打包成 `amll-ui.bundle.js`（约 2.5 MB），由插件在运行时用 `betterncm.fs.readFileText` 读出源码再 `new Function` 求值（读 30 ms，求值 65 ms）。
2. **AMLL 发布出来的样式 CEF 91 解析不了。** `style.css` 里用了原生 CSS 嵌套（`&`）与 Media Queries 4 的范围写法（`(height <= 1000px)`），Chrome 91 会把整块规则丢掉——表现是封面容器算成 0×0、布局塌陷。`scripts/flatten-css.mjs` 用 postcss 在构建期把它们摊平，`vendor/` 里是产物；不要在运行时用覆盖样式去救。
3. **CEF 91 没有 `Array.prototype.findLast`。** `@applemusic-like-lyrics/lyric` 解析多时间戳歌词行时用它，缺了会让整首歌的歌词解析失败（页面上只显示「歌词获取失败」）。`src/main.js` 顶部补了 `findLast` / `findLastIndex`。
4. **注入时没有 `body`，视口也是 0×0。** 脚本在 `document.body` 出现、且 `window.innerWidth/innerHeight` 大于 300 之后才创建节点，否则固定定位的元素会落到屏幕外。客户端启动过程中还会整体替换一次 DOM，样式必须在 body 就绪后再插入。
5. **播放状态只能用 InfLink。** 3.1.23 上 `betterncm.ncm.getPlayingSong()` 恒为 `null`，`getPlaying()` 抛 `Cannot read property 'data' of null`（音乐正在播放时也一样）；渲染进程里没有 `<audio>`、也没有 iframe。`window.InfLinkApi`（v3.4.0）提供 `getCurrentSong` / `getTimeline` / `getPlaybackStatus` / `getPlayMode` / `getVolume`，以及 `play` / `pause` / `next` / `previous` / `seekTo` / `toggleShuffle` / `toggleRepeat` / `setVolume`。它的播放状态有时停在 `Paused`，所以「进度在两次采样之间前进了」也当作正在播放。

歌词接口同样要走 XHR：同一个 URL，`fetch()` 在这个渲染进程里返回 `Failed to fetch`，`XMLHttpRequest` 则稳定 200 + JSON。

### 与 AMLL Player 的差异

界面就是 AMLL 的组件树，插件只做三件事：提供数据、提供窗口、接住回调。

- 整页的样式不是自己写的，是从 AMLL Player 的 `packages/player/src/components/AMLLWrapper/index.module.css` 抄过来的 `.lyricPage`：`transform: translateY(100%)` → `0`、`0.5s cubic-bezier(.25,1,.5,1)`、升起时顶部圆角从 `1em` 收到 `0`、底色 `#222`。
- 页面根节点必须有 `isolation: isolate`。AMLL 的控制条用 `mix-blend-mode: plus-lighter` 叠色，没有独立层叠上下文时它会和客户端背后那张浅色界面混合，白字、白色图标、时间统统被冲成一片白——之前「看不清」就是这个原因，不是配色问题。
- 基底字号 12px，和 AMLL Player 的 `:root`（`packages/player/src/styles.css`）一致；字体家族也照它的 `--amll-font-family` 写。
- 背景设置页就是 AMLL Player 的那四项：`mesh`（网格渐变，缺省）、`pixi`、`titanium`、`css-bg`，外加 `lyricBackgroundFPS`、`lyricBackgroundRenderScale`、`lyricBackgroundStaticMode` 三个开关，默认值也照 AMLL（60 fps / 1 倍）。之前自己加的 `isolation` 选项已经删掉——AMLL Player 没有这个渲染器。
- 关闭歌词页 520 ms（= AMLL 的 0.5s 位移动画）后把组件树整个卸载：只 `display: none` 的话页面还在继续跑 rAF，实测渲染进程会一直占用约 60% 的单核，卸载后回到 12% 左右。
- 播放进度每秒只推 30 次。客户端跑 144 Hz，逐帧写 atom 会让每帧多花 ~9 ms 在 React 上，整页掉到 27 fps；30 次足够，AMLL 的歌词本身在两次之间自己插值。

除此之外没有加任何自己的按钮或图标：关闭用 AMLL 的 control thumb，设置入口用 AMLL 的 `⋯`，播放列表用 AMLL 的队列按钮。

### 播放列表从哪来

3.x 客户端把队列放在它自己的 dva/redux store 里（`state.playingList.curPlayingList`），这个 store 建在模块闭包里，只交给了 react-redux 的 `<Provider>`，插件拿不到模块本身。`src/queue.js` 换了一条路：从根容器的 `__reactContainer$…` 往下走 fiber，找到持有 `getState`/`dispatch` 的 provider，直接把 store 取出来。

- `getQueue()` 把 `curPlayingList` 归一化成 `{ id, name, artist, album, duration, cover, entry }`
- `subscribe()` 直接挂在 `store.subscribe` 上，队列一变就刷新面板
- `playQueueItem(index)` 派发客户端自己的 `playing/playOneTrackInPlayingList`，也就是客户端点列表项时走的那个 action，所以是真正的切歌，不是插件自己模拟的播放
- `betterncm.ncm.getPlayingList()` 也接到了同一个数据源，返回 `{ data: [...] }`，给别的插件用

### 调试记录

- 歌词页打开后每隔一帧重试取歌词，会把失败放大成每秒数十次请求并烧满一个核——`src/overlay.js` 里用 `activeSongId` 记录“正在加载/已失败”的歌曲，失败后不再自动重试，重新打开才会重试。
- 状态必须在 `mount()` 之后再推一次：首次打开时歌曲信息先于 React 树写入，atom 写入会落空，页面显示“未知歌曲”。
- 切歌时要先把旧歌词清空，否则请求返回前新歌名下会挂着上一首的歌词。
- `betterncm.fs` 偶尔在客户端刚启动时不应答，表现为诊断文件不生成、AMLL 包读不到、歌词页黑屏——重启客户端即可，不是插件逻辑问题。
- 点歌词没有反应：这个版本的 `onLyricLineClickAtom` 给的是**渲染出来的歌词行对象**（`line` / `bgLine`），不是带 `time` 的事件；时间戳要从 `line.getLine().startTime` 取。AMLL 的播放器已经把可视位置跳过去了，插件只负责把同一个时间发给 InfLink 的 `seekTo`。

### 诊断

插件把最近 80 条事件写进 `%LOCALAPPDATA%\BetternCM\amll-diag.txt`（一条 JSON 数组，`ready` 带视口尺寸，`open` 带当前歌曲、进度与播放状态，`loader` 带 AMLL 包的读取与求值耗时，歌词成功时带行数、来源 `yrc`/`lrc` 与请求轨迹，`error`/`rejection` 记录未捕获异常）。

写入不能追加，只能整体覆盖，所以日志在内存里累积后整块写回；文件末尾的空格是刻意的填充，避免短内容留下上一次的尾巴。

## 鸣谢

- [Apple Music-like Lyrics](https://github.com/Steve-xmh/applemusic-like-lyrics) —— 歌词渲染与整页界面
- [BetterNCM](https://github.com/std-microblock/BetterNCM) —— 插件运行时
- [NextNCM](https://github.com/yuzh0816/NextNCM) —— 3.1 客户端适配

## License

MIT
