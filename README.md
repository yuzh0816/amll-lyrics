# AMLL Lyrics

网易云音乐 3.1 的歌词页，界面直接复用 [AMLL Player](https://github.com/Steve-xmh/applemusic-like-lyrics) 的 `PrebuiltLyricPlayer` 组件树，
歌词渲染来自 [Apple Music-like Lyrics](https://amll.dev/)。
以 [BetterNCM](https://github.com/std-microblock/BetterNCM) 插件形式加载，配合 [NextNCM](https://github.com/yuzh0816/NextNCM) 在 3.1.23 客户端上使用。

![界面](docs/preview.png)

## 功能

- 复用 AMLL Player 的整页布局：封面、歌曲信息、进度条、随机／上一首／播放／下一首／循环、音量
- 逐字歌词（YRC）与逐行歌词（LRC），带 Apple Music 的模糊、缩放与逐字高亮
- 封面背景（按 AMLL 自己的 `css-bg` 渲染器铺满整页）
- 翻译歌词、音译歌词
- 点击播放栏上的歌名／专辑区域打开，覆盖整个窗口（含底部播放栏）；`Esc` 关闭
- 右上角齿轮打开设置页，所有选项实时写回 AMLL 的 atom 并持久化

## 安装

1. 确认已安装 [NextNCM](https://github.com/yuzh0816/NextNCM)（自带 BetterNCM 运行时）。
2. 安装 [InfLink](https://github.com/InfLink-rs/InfLink-rs) 插件：3.1.23 客户端的 BetterNCM 播放状态接口已经失效（见下文），当前歌曲与播放进度由 InfLink 提供。
3. 下载本仓库的 `plugins/amll-lyrics.plugin`，或自行构建（见下）。
4. 把 `amll-lyrics.plugin` 放进 `%LOCALAPPDATA%\BetternCM\plugins\`。
5. 重启网易云音乐。右下角出现圆形歌词按钮即为加载成功。

没有安装 InfLink 时插件仍可打开，但取不到歌曲与进度，只会显示占位提示。

## 使用

| 操作 | 说明 |
| --- | --- |
| 点击播放栏歌名／专辑 | 打开歌词页 |
| 点击右下角圆形按钮 | 打开／关闭歌词页 |
| `Esc` | 关闭歌词页 |
| 右上角齿轮 | 打开歌词设置 |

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
src/main.js        注入入口：定位、入口按钮、快捷键、诊断输出
src/overlay.js     歌词页外壳：整页容器、齿轮与关闭按钮、播放状态同步
src/ui.js          AMLL 状态桥：把歌曲、歌词、播放位置写进 AMLL 的 atom
src/amll-ui.js     AMLL 打包入口：React 19 + PrebuiltLyricPlayer
src/settings.js    设置页
src/player.js      播放状态桥：当前歌曲、进度、播放／暂停
src/lyrics.js      歌词接口：YRC/LRC 解析、翻译合并
src/amll-loader.js 运行时加载 AMLL 包
scripts/flatten-css.mjs  把 AMLL 的样式编译成 CEF 91 能解析的形式
vendor/            编译后的 AMLL 样式
```

### 五个必须知道的限制

1. **AMLL 不能打进 `startup_script.js`。** 客户端是 CEF 91，注入脚本在 document start 执行；在那时求值 AMLL 的模块图会让渲染进程直接崩溃（BetterNCM Crashed）。因此 AMLL 单独打包成 `amll-ui.bundle.js`（约 2.5 MB），由插件在运行时用 `betterncm.fs.readFileText` 读出源码再 `new Function` 求值（读 45 ms，求值 60 ms）。
2. **AMLL 发布出来的样式 CEF 91 解析不了。** `style.css` 里用了原生 CSS 嵌套（`&`）与 Media Queries 4 的范围写法（`(height <= 1000px)`），Chrome 91 会把整块规则丢掉——表现是封面容器算成 0×0、布局塌陷。`scripts/flatten-css.mjs` 用 postcss 在构建期把它们摊平，`vendor/` 里是产物；不要在运行时用覆盖样式去救。
3. **注入时没有 `body`，视口也是 0×0。** 脚本在 `document.body` 出现、且 `window.innerWidth/innerHeight` 大于 300 之后才创建节点，否则固定定位的元素会落到屏幕外。客户端启动过程中还会整体替换一次 DOM，样式必须在 body 就绪后再插入。
4. **播放状态只能用 InfLink。** 3.1.23 上 `betterncm.ncm.getPlayingSong()` 恒为 `null`，`getPlaying()` 抛 `Cannot read property 'data' of null`（音乐正在播放时也一样）；渲染进程里没有 `<audio>`、也没有 iframe，进度无从抓取。`window.InfLinkApi` 提供 `getCurrentSong()`、`getTimeline()`、`getPlaybackStatus()` 与事件订阅，是唯一可靠来源。`getPlaybackStatus()` 返回的是 `"Playing"` / `"Paused"` 这样的字符串，也见过布尔与对象形态，`src/player.js` 里统一做容错解析。
5. **歌词接口要走 XHR。** 同一个 URL，`fetch()` 在这个渲染进程里返回 `Failed to fetch`，`XMLHttpRequest` 则稳定 200 + JSON，所以 `src/lyrics.js` 首选 XHR，`fetch` 只作后备。

### 与 AMLL Player 的差异

界面是 AMLL 的组件树，插件只做三件事：提供数据、提供窗口、藏掉两处不适用的装饰。

- 藏掉 `-DaA0W_thumb`（AMLL Player 自己的窗口拖拽把手）和 `GOs7HW_menuButton`（它的弹出菜单 portal 到 `<body>` 会被本层盖住，点了只剩遮罩）。设置入口换成右上角齿轮。
- 背景用 AMLL 自己的 `css-bg` 渲染器 + `cssBackgroundPropertyAtom`（封面 + 深色渐变），而不是默认的 `mesh`：后者会把亮封面整页点亮，白字糊在浅底上。
- 打开／关闭是 200 ms 的透明度 + 轻微缩放过渡，不改变 AMLL 的任何动画。

### 调试记录

- 歌词页打开后每隔一帧重试取歌词，会把失败放大成每秒数十次请求并烧满一个核——`src/overlay.js` 里用 `activeSongId` 记录“正在加载/已失败”的歌曲，失败后不再自动重试，重新打开才会重试。
- 状态必须在 `mount()` 之后再推一次：首次打开时歌曲信息先于 React 树写入，atom 写入会落空，页面显示“未知歌曲”。
- `betterncm.fs` 偶尔在客户端刚启动时不应答，表现为诊断文件不生成、AMLL 包读不到、歌词页黑屏——重启客户端即可，不是插件逻辑问题。
- 客户端窗口右上角有一段区域会被页面自身的元素吃掉点击，齿轮／关闭按钮用 `z-index: 100000` 才稳定可点。

### 诊断

插件把最近 80 条事件写进 `%LOCALAPPDATA%\BetternCM\amll-diag.txt`（一条 JSON 数组，`ready` 带视口尺寸与按钮位置，`open` 带当前歌曲、进度与播放状态，`loader` 带 AMLL 包的读取与求值耗时，歌词成功时带行数、来源 `yrc`/`lrc` 与请求轨迹，`error`/`rejection` 记录未捕获异常）。

写入不能追加，只能整体覆盖，所以日志在内存里累积后整块写回；文件末尾的空格是刻意的填充，避免短内容留下上一次的尾巴。

## 鸣谢

- [Apple Music-like Lyrics](https://github.com/Steve-xmh/applemusic-like-lyrics) —— 歌词渲染与整页界面
- [BetterNCM](https://github.com/std-microblock/BetterNCM) —— 插件运行时
- [NextNCM](https://github.com/yuzh0816/NextNCM) —— 3.1 客户端适配

## License

MIT
