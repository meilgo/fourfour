# FourFour 测试指南

所有命令均从含 `index.html` 的仓库根目录运行。当前工作区的目录是 `D:\软件制作\鼓机\fourfour\fourfour`。本次使用 Windows、Node 24.18 和本机 Chrome。无须安装 npm 包。建议使用 Node 24，浏览器驱动依赖原生 WebSocket。Chrome 不在默认安装路径时，把环境变量 `CHROME_PATH` 指向浏览器可执行文件。

## 构建和回归

```powershell
node tools/build-offline.cjs
node tools/build-offline.cjs --check
node tools/check-all.cjs --no-browser
node tools/check-all.cjs --standalone
```

- 构建会写入 `offline-samples.js` 和 `../../FourFour.html`。运行前确认后一位置用于本项目。只需检查时使用 `--check`，它会读取现有文件，与当前源码和内置采样逐字节比对。
- `--no-browser` 覆盖 JS 语法、Node 测试和离线产物一致性。只跑单元测试可执行 `node --test test/audio-cache.cjs test/drum-analysis.cjs test/loop.cjs`。
- 直接运行 `node tools/check-all.cjs` 增加浏览器回归和三个播放入口。附加 `--standalone` 会在单文件版再跑双主题布局、鼓组与节奏灯、电平、Loop、自动扒鼓、采样管理、可视化、节拍器、录音和跨页面保存。
- 现有 126 个内置采样已随项目保存。如需从原始压缩包重做新增的 82 个单击声，按 [音源清单](samples/Commons/SOURCES.md) 核对压缩包，解压后运行 `node tools/prepare-commons.cjs "<解压目录>"`，再构建和回归。
- 更新拟物材质算法时先用 Node 24 执行 `node tools/render-surfaces.cjs`，检查 `surfaces.css` 的变化，再重新构建。
- Chrome 使用临时用户配置，屏蔽外部 MP3 编码脚本，静音运行并检查音频图。录音检查在浏览器内解析 WAV，拦截下载。HTTP 用例只在 `127.0.0.1` 的临时端口提供应用资源，结束时关闭。已有本地服务时可另用 `node tools/check-audio.cjs --web` 验证 4173 端口。

## 整曲测试

选择有权使用的本地音频，长度不超过 5 分钟，文件不超过 64 MB。回归样本需要有可识别鼓点和足够的小节用于定位、分组和局部编辑。下面示例选取工作区测试目录中的第一首 MP3，文件不会加入版本库。

```powershell
$song = (Get-ChildItem -LiteralPath '..\..\扒鼓测试音源' -Filter '*.mp3' | Select-Object -First 1).FullName
node tools/check-all.cjs --standalone --song "$song"
```

单独执行 `node tools/check-audio.cjs --song "$song"` 可复查整曲路径。日志包含自动鼓组选择、候选和实际导入的鼓组。比较编辑器网格、导入后的每个小节、整曲循环和重载后结果。该检查不能代替有人工标注的识别准确率测试。测试输出会显示本机路径，外发日志前请检查文件名。

## 故障定位

| 单项命令 | 检查范围 |
| --- | --- |
| `node tools/check-delivery.cjs` | 在本机模拟公网主站与 COS，验证 126 个采样、旧地址、HTTP 及解码故障、超时回退、切组取消和只补缺层 |
| `node tools/check-beta-audio.cjs` | 单独联网运行，在隔离 Chrome 中检查实际测试站每个鼓组的加载用时、COS 请求、同站回退和解码结果 |
| `node tools/check-design.cjs` | 双主题开关位置、旧偏好迁移、面板收展中间帧和快速反向、短编排与长编排、平板布局 |
| `node tools/check-kits.cjs` | 六组快捷入口、特色与用户菜单、九套音色逐层解码、侧灯亮起时刻、衰减、静音、模式与减少动态效果 |
| `node tools/check-levels.cjs` | 参考鼓型、九套鼓组与预设组合、重音、推子、静音、重复密集击打峰值及原音和鼓点试听 |
| `node tools/check-library.cjs` | 冷启动编辑、音层、跨 Bank 音色、重复 999 次时定位和回绕、自动草稿、旧数据与存储配额 |
| `node tools/check-sync.cjs` | 多个标签交替导入与保存、同名冲突、另存与重新读取，支持 Web Locks 时追加并发写入 |
| `node tools/check-workspaces.cjs` | 工作区切换、双指、取消触摸、拖动缩放、两种主题和平板横竖屏 |
| `node tools/check-loop.cjs` | 录制、音色隔离、重录、保存重载、48 槽接龙、删除和重排 |
| `node tools/check-import.cjs` | 八组已知采样混音、候选试听、取消与保留原鼓组、三轨 PCM 比对、双语小屏、分析失败、5 分钟音频、临时导入和重试 |
| `node tools/check-samples.cjs` | 鼓组分配、上传、试听取消、回滚、配额失败和刷新后的 IndexedDB 音频 |
| `node tools/check-performance.cjs` | 场景绘制、光效测量、动态降帧、减少动态效果和偏好保存 |
| `node tools/check-metro.cjs` | 拍号、细分、重拍与静音、快速变速、节拍时刻和停止后的实际 PCM 输出 |
| `node tools/check-recording.cjs` | 录音中断与恢复、录制时长、重复启动、双声道 WAV、节点释放和编码异常回退 |
| `node tools/check-audio.cjs --local-web` | 本地页面、单文件和 HTTP 下的内置鼓组、原音试听、鼓点试听、叠加与导入播放 |

### 新音源上线

1. 线上主源是 `fourfour-samples-1333371641.cos.ap-guangzhou.myqcloud.com`。在 COS 根目录保留仓库的 `samples/...` 路径，如 `samples/Commons/Rock/Kick.wav`。目录名、空格和大小写应与本地一致。只同步内置打击声，避免把开发目录、用户作品或测试歌曲放进桶里。
2. 用测试站的 Origin 检查对象的 HTTP 状态、跨域响应与文件长度。用浏览器实际解码，另用本机 `check-delivery` 覆盖故障情况。COS 以外仍需保留仓库中的 WAV 作为回退，并重建离线包。
3. 推送 `beta` 后，核对线上版本并手动运行 `node tools/check-beta-audio.cjs`。此检查访问公网，未加入日常离线回归。确认每个鼓组都能解码并核查是否使用了同站回退。只查看 Vercel 的部署状态无法确定采样是否已同步。

### 音色和电平

用 `check-levels` 输出的两小节 Rock 参考比较不同版本。统一 120 BPM、第一层音色、无重音，主音量和轨道音量均为 80%，48 kHz 双声道。脚本检查九套参考 RMS 差小于 1.5 dB，压力混音的采样峰值不超过 0.96，静音输出为零。测量对象是浏览器输出的 PCM，实际设备听感和重建真峰值另行验证。

`check-import` 用不同鼓组的真实单击采样生成同名、同网格的混音。另用独立录音手测时，在一个包含至少两轨多次起音的片段中对比自动选择、两项候选和手动选择。先记盲听偏好，再核对推荐。单轨、静音或参考不可用时检查是否保留原鼓组。关闭弹窗后原作品应保持不变。

### 跨页面压力测试

运行 `node tools/check-sync.cjs --stress` 在临时浏览器中让两个页面并发保存 500 轮，用新页面核对 1,000 个不同名称的作品。默认套件先做交替保存、20 对并发另存和强制陈旧读取测试。压力测试需要 Web Locks 和可用的 IndexedDB，会检查写入是否成功、刷新后是否有缺失、内容和版本摘要是否匹配。

Web Locks 用于给同一曲库的写入排队。每次写入后仅覆盖该曲库最新的一条版本摘要，检测窗口为 30 秒。浏览器无法提供锁或 IndexedDB 时保护能力会降低。测试没有覆盖跨设备、旧版页面同时编辑、进程崩溃或人为清空存储。

需要截图核对平板布局时运行 `node tools/check-workspaces.cjs --screens "$env:TEMP\fourfour-screens"`。浏览器触控模拟和绘图调用计数只用于回归比较。真实输入延迟、掉帧、温度和扬声器输出需要设备验证。

## 真机与发布前手测

记录设备、系统版本、浏览器、屏幕方向、音频输出和访问入口。使用专用测试作品，避免用唯一的正式作品试验删除或清空存储。

1. 在 iPad Safari 首次打开页面，轻触播放。依次验证内置套件有声，主音量、通道音量、独奏和静音可控。
2. 打击模式同时敲两个垫，切换音层后叠录同一垫。单独静音、重录一层，保存并刷新。逐层听辨音色、力度和相位，确认原层保持不变。
3. 横竖屏各检查黑白和真实主题。长按移动和缩放打击垫，验证边界和重载。短滑滚动长接龙，长按重排，取消手势后不误触。
4. 对比主播放与接龙播放，拖动定位条越过重复段，修改局部槽后核对公用 Bank。以原音试听首尾及变速段，记录误触、漏拍和首拍偏差。
5. 节拍器以 6/8 和多种细分播放，改变强弱拍、静音、快速变速和切换模式。录音中切后台、锁屏再返回，确认无重复节拍，导出时长与实际录制内容一致。
6. 用同一设备持续播放和叠录，切换光效、系统减少动态效果及输出设备。记下异常发生时间、音频状态和复现步骤。
7. 在预发布环境检查旧版本数据、资源缓存和真实下载文件。分别验证在线 MP3 编码和离线 WAV 的可播放性。
