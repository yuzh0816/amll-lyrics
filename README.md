# AMLL Lyrics

网易云音乐 3.1 的 Apple Music 风格歌词页，基于 [Apple Music-like Lyrics](https://amll.dev/) 渲染。
以 [BetterNCM](https://github.com/std-microblock/BetterNCM) 插件形式加载，配合 [NextNCM](https://github.com/yuzh0816/NextNCM) 在 3.1.23 客户端上使用。

![界面](docs/preview.png)

## 功能

- 逐字歌词（YRC）与逐行歌词（LRC），带 Apple Music 的模糊、缩放与逐字高亮
- 封面取色背景（模糊封面 + 渐变遮罩）
- 翻译歌词合并显示
- 右下角圆形入口按钮，点击打开／关闭；`Esc` 关闭
- 歌词层在播放栏上方收住，原生播放控制始终可用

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
| 点击右下角按钮 | 打开／关闭歌词页 |
| `Esc` | 关闭歌词页 |
| `Ctrl/⌘ + Alt/Shift + L` | 备用快捷键（部分窗口状态下客户端会先吃掉组合键，以按钮为准） |

歌词页只在有歌曲播放时显示歌词；播放播客、电台时显示占位提示。

## 开发

```powershell
npm install
npm run build                 # 产物写入 dist/
powershell -File tools/install.ps1   # 打包并安装到 BetterNCM 插件目录
```

发布结构：`plugin/manifest.json` + `dist/*` 打成一个 zip，扩展名 `.plugin`，文件名必须是 manifest 里的 `slug`。

### 目录

```
src/main.js        注入入口：定位、入口按钮、快捷键、诊断输出
src/overlay.js     歌词页外壳：封面、标题、模糊背景、AMLL 挂载
src/player.js      播放状态桥：当前歌曲、进度、播放／暂停
src/lyrics.js      歌词接口：YRC/LRC 解析、翻译合并
src/amll-loader.js 运行时加载 AMLL 库
src/amll-lib.js    AMLL 库的打包入口
src/style.css      插件自身的样式
```

### 四个必须知道的限制

1. **AMLL 不能打进 `startup_script.js`。** 客户端是 CEF 91，注入脚本在 document start 执行；在那时求值 AMLL 的模块图会让渲染进程直接崩溃（BetterNCM Crashed）。因此 AMLL 单独打包成 `amll-core.bundle.js`，由插件在运行时用 `betterncm.fs.readFileText` 读出源码再 `new Function` 求值。
2. **注入时没有 `body`，视口也是 0×0。** 脚本在 `document.body` 出现、且 `window.innerWidth/innerHeight` 大于 300 之后才创建节点，否则固定定位的元素会落到屏幕外。客户端启动过程中还会整体替换一次 DOM，样式必须在 body 就绪后再插入。
3. **播放状态只能用 InfLink。** 3.1.23 上 `betterncm.ncm.getPlayingSong()` 恒为 `null`，`getPlaying()` 抛 `Cannot read property 'data' of null`（音乐正在播放时也一样）；渲染进程里没有 `<audio>`、也没有 iframe，进度无从抓取。`window.InfLinkApi` 提供 `getCurrentSong()`、`getTimeline()`、`getPlaybackStatus()` 与事件订阅，是唯一可靠来源。
4. **歌词接口要走 XHR。** 同一个 URL，`fetch()` 在这个渲染进程里返回 `Failed to fetch`，`XMLHttpRequest` 则稳定 200 + JSON，所以 `src/lyrics.js` 首选 XHR，`fetch` 只作后备。

### 调试记录

- 歌词页打开后每隔一帧重试取歌词，会把失败放大成每秒数十次请求并烧满一个核——`src/overlay.js` 里用 `activeSongId` 记录"正在加载/已失败"的歌曲，失败后不再自动重试，重新打开才会重试。

### 诊断

插件把最近 80 条事件写进 `%LOCALAPPDATA%\BetternCM\amll-diag.txt`（一条 JSON 数组，`ready` 带视口尺寸与按钮位置，`open` 带当前歌曲与进度，`loader` 带 AMLL 库的读取与求值耗时，歌词成功时带行数、来源 `yrc`/`lrc` 与请求轨迹）。

写入不能追加，只能整体覆盖，所以日志在内存里累积后整块写回；文件末尾的空格是刻意的填充，避免短内容留下上一次的尾巴。

## 鸣谢

- [Apple Music-like Lyrics](https://github.com/Steve-xmh/applemusic-like-lyrics) —— 歌词渲染
- [BetterNCM](https://github.com/std-microblock/BetterNCM) —— 插件运行时
- [NextNCM](https://github.com/yuzh0816/NextNCM) —— 3.1 客户端适配

## License

MIT
