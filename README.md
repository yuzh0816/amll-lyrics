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
2. 下载本仓库的 `plugins/amll-lyrics.plugin`，或自行构建（见下）。
3. 把 `amll-lyrics.plugin` 放进 `%LOCALAPPDATA%\BetternCM\plugins\`。
4. 重启网易云音乐。右下角出现圆形歌词按钮即为加载成功。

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

### 两个必须知道的限制

1. **AMLL 不能打进 `startup_script.js`。** 客户端是 CEF 91，注入脚本在 document start 执行；在那时求值 AMLL 的模块图会让渲染进程直接崩溃（BetterNCM Crashed）。因此 AMLL 单独打包成 `amll-core.bundle.js`，由插件在运行时用 `betterncm.fs.readFileText` 读出源码再 `new Function` 求值。
2. **注入时没有 `body`，视口也是 0×0。** 脚本在 `document.body` 出现、且 `window.innerWidth/innerHeight` 大于 300 之后才创建节点，否则固定定位的元素会落到屏幕外。客户端启动过程中还会整体替换一次 DOM，样式必须在 body 就绪后再插入。

### 诊断

插件会把最近一次状态写进 `%LOCALAPPDATA%\BetternCM\amll-diag.txt`（`ready` 事件包含视口尺寸、按钮位置、样式是否生效）。

## 鸣谢

- [Apple Music-like Lyrics](https://github.com/Steve-xmh/applemusic-like-lyrics) —— 歌词渲染
- [BetterNCM](https://github.com/std-microblock/BetterNCM) —— 插件运行时
- [NextNCM](https://github.com/yuzh0816/NextNCM) —— 3.1 客户端适配

## License

MIT
