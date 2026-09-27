# 🥁 Drum Machine - 任务清单

## 🔴 紧急（今天做）
- [x] **Git 归档** — 把最近两周未提交的代码提交到 beta 分支
- [x] **清理备份文件** — 删除 .reveal-backup 文件（已进 Git 则不需要）

## 🚀 上线前优化（当前主线）
> 目标：鼓机整体已完成约 90%，本轮聚焦「 UI 与性能优化」，完成后推送到 `main` 上线正式版。
> 以下为用户测试后逐条提出的优化点（共 8 项），仅记录，待逐项确认后实现：

### 🐛 功能 / Bug
- [ ] **打击模式 loop 多层串音** — ~~代码已修复（录制侧显式携带层级、量化直接赋值，不再累加计数）~~ 待真机复测确认后勾掉
- [x] **打击模式移除 tap 测速** — 已删除 TAP 按钮及 `dpTapTempo`；一并清理死代码：自动测速 `dpFeedTempo`（早已无调用点）与 `dpTapTimes/dpTapIntervals` 状态、i18n 文案 `tapTempo`、CSS `.dp-tap` 样式；录制预备提示改为引导先在传输区设 BPM（script.js rev=186 / style.css rev=163 / index.html）

### 🎛️ 打击模式 UI 重构
- [ ] **打击模式界面 UI 重设计** — 打击模式虽已与音序模式分开，但切换过去后，部分音序模式专属的功能按钮仍显示/仍可点击，不符合逻辑；需重新思考打击模式界面，隐藏或禁用不相关控件
- [ ] **iPad 端打击模式：自定义打击垫大小 + 层级交互优化**

### 📱 iPad / 触控适配
- [ ] **iPad 端整体界面优化** — 主要为了更好地点击与交互（触控目标尺寸、布局适配）

### 🔊 音频
- [x] **Acoustic 套件响度偏小** — 已按实测各乐器攻击段 RMS 逐通道均衡（data.js `Acoustic.channelGains`，输出对齐最响套件并留 headroom）；同时把重音从绝对写死 `finalGain=1` 改为相对 `×1.35`（否则均衡后 `cg>1` 时普通命中反比重音还响）（data.js rev=2 / script.js rev=189）

### 🎨 可视化 & 性能
- [ ] **音频可视化界面优化** — 观感仍不够好看，且存在不流畅的抖动/抽搐
- [ ] **性能优化（iPad 重点）** — iPad 端体验不够好，光效消耗大量性能且观感一般，需在性能与视觉之间重新权衡

## ✅ 已完成（存档）
- [x] **客户端采样 & 通道管理** — 采样管理扩展为"采样 & 通道管理"：上传/试听/重命名/删除采样；新增/重命名/删除用户通道；采样分配到通道（作为音层，支持多层配置）；用户通道注入套件并出现在通道选择菜单（morph 菜单），可被音序器直接调用；旧版"按标准通道分类"数据自动迁移为用户通道；修复分配后无法试听的 bug；localStorage 元数据 + IndexedDB 音频 Blob 持久化
- [x] **采样 & 鼓组管理（全屏界面）** — 弹窗升级为与鼓机同尺寸的全屏管理界面；鼓组→通道→层级→采样四级管理：内置鼓组可直接编辑（改名=另存新鼓组）、新建/克隆/删除鼓组、恢复内置鼓组；通道新增（置顶插入）/重命名/删除、层级双下拉分配 + 采样块拖拽（跨通道/改层级）；采样库分两区："我的上传"支持文件夹新建/重命名/删除与拖拽归类（持久化），"内置采样"按鼓组文件夹折叠展示（可试听/拖拽/分配到通道层级）；编辑会话机制：保存/恢复默认/未保存返回提示；上传采样重命名实时同步编辑器；原生 confirm 全部替换为自定义弹窗
- [x] **打击模式（基础能力）** — Loop 分层录制 / 实时量化 / 自动测速；与音序模式暂时解耦（`DP_LINKED_TO_SEQ = false`）；独立节奏命名空间（`dpRhythms`，localStorage 持久化）；播放层隔离；键盘 L 快捷绑定 Loop；iPad 触控优化（Loop 按钮 52px / 其他 pill 40px）
- [x] **体验优化（已完成部分）** — 播放序列 UI（seq-slot Reveal 光效 / 呼吸动画 / 重复小圆点底部横排）；打击模式视觉隔离修复；频谱面板硬件化重设计；pad 面板光效系统优化；传输按钮 Reveal 高光闪现修复
- [x] **打击模式 Loop 增强：重音叠录 + 接龙序列 + A/B/C/D 命名 + 顶栏打磨** — ①**重音叠录**：回放中一键进入（自动起播），跟循环敲 pad 即时吸附到最近音点叠加力度加权（上限 127），再按退出；仅对 16 步固定网格开放，可变长 loop 提示未实现；②**保存为 Loop**：把整段多层变长快照存入 A/B/C/D 槽（圆钮可删除带确认，重录=载入工作区再存覆盖）；③**接龙序列**：可变长、可含休止、逐段可设循环次数（1-16 chip / 弹框任意正整数）、支持拖拽重排（在中间插休止）；④**顶栏 UI**：Bank / Loop 圆钮统一 A/B/C/D 命名（弃用数字/汉字）、打击垫默认正方形、两排按钮右缘逐列上下对齐、小标题 Loop/Bank、接龙播放圆钮常驻两种模式、已填槽位纳入 Reveal 光效并修复呼吸光晕被音频面板遮挡

## ⏸️ 暂挂 / ❌ 取消（本轮不做）
- [~] **打击模式 × 音序模式联动重设计** — 暂挂（当前 `DP_LINKED_TO_SEQ = false`，待后续重新定义后启用）
- [~] **打击模式节奏 chip 删除/重命名操作区** — 暂挂
- [~] **象限面板**（库乐队式四象限自动生成节奏）— 暂挂
- [~] **移动端适配**（响应式布局 + 触摸交互）— 暂挂
- [~] **音频扒谱**（上传鼓音频自动识别映射）— 暂挂
- [~] **账号系统**（注册登录、作品保存）— 暂挂
- [~] **商业化**（付费模式设计）— 暂挂
- [x] ~~**管理端完善**（节奏面板照搬客户端 / 音频交互优化 / 保存导出优化）~~ — **取消**：管理端能力已融入客户端「采样 & 鼓组管理」全屏界面，`admin.*` 不再单独开发

## 🐛 已知问题
（请补充：当前遇到的 bug 或体验问题）

## 最近更新
- 2026-09-27: 上线前优化批量打磨（待真机复核）——①**打击模式工具栏精简**：移除大屏多余小点、把拍号「1 2 3 4」从绝对叠加层迁入工具栏并删除「打击模式」文字，改为打击模式下**常驻**（`.dp-beat-numbers` 内联化、字号 15px、非高亮即时清除修 4→1 残留辉光）；②**Loop 按钮播放联动**：点 Loop 自动起播、再点 Loop 停播（`dpToggleLoopRecord` 统一 start/stop+录制）；③**空格恒为播放/暂停**：全局 keydown 去掉对 button 的排除并 `preventDefault`，仅文本输入与弹窗/键位捕获态放行；④**重音改相对 ×1.35 + Acoustic 响度均衡回落留 headroom**（见音频条目）；⑤**修复 CSS `zoom` 坐标系错乱**：main.app 的 iPad 缩放 `zoom<1` 使 `getBoundingClientRect`(布局坐标) 与 `clientX`(视觉坐标) 不同系——总/通道音量条、smartDrums XY(`sdPosFromEvent`)、display-stage pad 拖动缩放(`dpDragPad`) 比值错乱（音量条点击跳最左、拖不动）；新增 `_effectiveZoom(el)` 累乘祖先 zoom 换算对齐（`zoom=1` 等价、无回归）（script.js rev=191 / style.css rev=165 / data.js rev=2 / index.html）
- 2026-09-27: 打击模式移除 tap 测速——删除顶栏 TAP 按钮（index.html）与 `dpTapTempo`，顺带清理早已无调用点的自动测速死代码 `dpFeedTempo`、`dpTapTimes/dpTapIntervals` 状态与重置点、中英文案 `tapTempo`、CSS `.dp-tap` 样式；`loopBpmHint` 提示改为「建议先在传输区设好 BPM，再跟着 click 敲击录制」（script.js rev=186 / style.css rev=163 / index.html）
- 2026-09-27: 主播放/接龙播放分工统一 + 接龙钮样式对齐 + 顶栏圆形拖拽改造——①两模式统一：主播放只循环当前选中 Bank/Loop（音序不再自动切 Bank），接龙播放才按槽位跑整条序列（新增 `seqPlayArrangement` 标志，与打击模式 `dpPlayArrangement` 对称）；②接龙播放钮视觉与主播放键完全一致（40px 圆 / 白底选中态 / play↔pause 图标切换）；③弃用 HTML5 拖放，改为长按 ~0.3s 起拖的 pointer 拖拽 + 跟随手指的圆形 `.dp-drag-ghost`（iPad 触屏可用、无方形拖影），bank 拖入设槽/追加、槽拖到槽重排（script.js rev=185 / style.css rev=162 / index.html）
- 2026-09-27: 顶栏两排按钮逐列对齐修复——接龙播放圆钮改为**常驻**（音序/打击模式都有，作第二行最右列，音序模式下等同主播放）、小标题去掉多余 `margin-left:4px` 使右锚定两排上下对齐；正方形打击垫（`.dp-pad` `aspect-ratio:1/1`，coarse 绝对定位不受影响）；接龙槽位支持**拖拽重排**（中间插休止，`dpMoveSeqSlot` / 音序 `moveSeqSlot`）；「+Loop」药丸去重为单个圆形「+」；已填槽位纳入 Reveal 光效（`revealSelectors` 加 `.seq-slot.filled` + 渲染后 `refreshRevealEls()`）并抬升 `.bank-tabs` 层级修复呼吸光晕被可视化面板遮挡；保存 Loop 后顶部圆钮即时参与光效（bank 列表渲染后刷缓存）（script.js rev=184 / style.css rev=160 / index.html）
- 2026-09-27: 打击模式 Loop 接龙序列 + 重音叠录 + Bank/Loop A/B/C/D 命名（详见「已完成」存档条目）：Loop 圆钮可删除（带确认）、重音叠录仅锁 16 步网格、接龙序列可变长含休止与循环次数、顶栏工具区与命名重排（script.js / style.css / index.html）
- 2026-09-24: 删除管理端相关文件：`admin.html` / `admin.js` / `admin.css` / `admin-loader.js` / `fourfour-admin-data (1).json` 已从仓库移除；清理 `script.js` 中失效的 `adminRhythmMeta` / `window.FOURFOUR_ADMIN_RHYTHM_META` 死代码（selectRhythm 内的管理员 BPM/套件覆盖分支）；`index.html` 本来未引用 admin，无需改动（script.js / data.js / PROJECT.md）
- 2026-09-24: 项目收敛决策——**取消管理端**（能力已融入客户端「采样 & 鼓组管理」全屏界面，`admin.*` 不再单独开发）；**暂挂**打击模式×音序联动、节奏 chip 操作区、象限面板、移动端适配、音频扒谱、账号系统、商业化；主线切换为「上线前优化」，目标完成后推送 `main` 上线正式版（TODO.md / PROJECT.md）
- 2026-09-23: 打击模式与音序模式暂时解耦：新增 `DP_LINKED_TO_SEQ` 开关（默认 false），关断进入/退出模式时重置网格、强制合并时间线、loop 写入音序等 8 处耦合点；播放层隔离：`playStep` 打击模式跳过音序网格、loop 层仅限打击模式回放；`start()` 打击模式无 loop 时提示“录制 loop”面。 `dpUpdateSoundingPads` 修复未联动时音序网格内容仍驱动 pad 小圆点闪动问题（script.js）
- 2026-09-23: 打击模式独立节奏命名空间：新增 `dpRhythms` （localStorage `fourfour_dp_rhythms_v1`）存储 loop 层+上下文；进入打击模式默认空白或加载当前节奏；保存为打击节奏（不触碰 `bankStates`）；节奏 chip 行新增紫色左边条的打击节奏；跨模式点击路字：音序模式点打击节奏→提示切换，打击模式点音序节奏→提示不支持（script.js / style.css）
- 2026-09-23: 打击模式键盘 L 快捷绑定 Loop 开关（`dpKeydown` 内，仅打击模式有效）（script.js）
- 2026-09-23: iPad 打击模式 Loop 按钮触控优化：`.dp-coarse .dp-loop` 放大至 52px 高，字体 16px 加粗，图标 20×20，录制态背景红色半透明+发光；其他 pill 统一提升至少 40px 满足 Apple 44pt 触控建议（style.css）
- 2026-09-23: 播放序列 UI 优化：①`.seq-slot.filled` 加入 Reveal 光效（悬停描边+光晕，与其他按钮一致）；②新增 `@keyframes seq-breathe` 呼吸动画，播放中 `updateSeqSlotHighlight()` 给当前槽位加 `.playing-current`；③重复次数小圆点从右侧竖向移到底部横向排列（`slot-repdots` 改 `bottom:-8px; flex-direction:row`）；`buildPlayOrder` 新增 `slotIdx` 字段供呼吸高亮查询（style.css / script.js）
- 2026-09-22: pad 面板光效优化：①修复音序网格边缘光晕被截断问题——`.seq-scroll` 改为 `overflow: visible`，box-shadow 与 glow-canvas bleed 不再被硬裁；② `revealSelectors` 加入 `.track-btn`，M/S 按钮可接收相邻 active pad 的 Reveal 方向性描边；③传输区布局重组——新增 `.transport-cluster` CSS Grid，mode-switch 对齐播放按钮行（grid-row:1）、record-timer 对齐录制按钮行（grid-row:2），列宽固定 76px 确保 timer 出现时 mode-switch 不右移；修复 `.record-timer` `display:flex` 覆盖 `[hidden]` 的 bug（加 `.record-timer[hidden]{display:none}`）；④ bank-tabs `margin-right` 改为 98px（= track-volumes 92px + gap 6px），右边缘对齐音序网格最后一列，BPM/音量随之左移；⑤ `.brand` 加 `align-self: flex-start; margin-top: 4px`，与播放按钮行水平对齐；⑥ pad hover 内部径向光晕移除（`.pad-hover-glow` opacity 始终为 0），只保留外部 box-shadow 光晕（style.css rev=145 / script.js rev=163）
- 2026-09-20: 取消频谱面板峰值帽：移除频谱条顶部被音频条顶起后缓慢落下的白色小帽，只保留频谱条本体的快攻慢放惯性（script.js rev=159）
- 2026-09-20: 取消频谱面板播放头白色进度条：进度反馈保留在 pad/beat 区域，避免 display-stage 与 pad 面板重复表达（style.css rev=137）
- 2026-09-20: 频谱面板硬件化重设计：彩虹色 16 粗条改为单色白灰渐变细条（40–80 根自适应，对数频率轴 + 高频补偿），加入 VU 惯性（快攻慢放）与峰值保持帽；display-stage 凹陷屏幕质感（扫描线 + 玻璃高光 + 内阴影）；新增纯 CSS 待机态（基线呼吸 + 扫描光带，播放时淡出）；频谱渲染按需唤醒/能量停靠，移除逐条 shadowBlur；修复 playhead 与 motion-layer 被不透明画布遮挡、合并时间线播放头列数硬编码越界（script.js rev=158 / style.css rev=136）
- 2026-09-20: 修复传输按钮 Reveal 高光闪现：播放按钮 `.play-btn.playing` 作为光源在暂停瞬间造成 restart/clear/record 上边缘高光单帧硬跳变；效果层兜底方案——任何方式暂停时立即熄灭播放光源并强制 1s 内传输按钮高光为 0（script.js rev=157）
- 2026-09-19: "采样 & 鼓组管理"全屏界面基本完成：四级层级编辑（鼓组/通道/层级/采样）、内置采样按鼓组文件夹折叠展示、上传采样文件夹管理（新建/重命名/删除/拖拽归类）、采样块拖拽跨通道/改层级、编辑会话保存机制、新增通道置顶插入；修复删除采样触发 IDE 报错（原生 confirm 全部替换为自定义弹窗）、文件夹塌陷成横线（flex-shrink）、上传采样重命名实时同步编辑器、采样库容器被旧 max-height 截断等问题；主界面 display-stage 频谱区与鼓盘网格左右对齐
- 2026-08-29: 客户端"采样管理"升级为"采样 & 通道管理"：用户通道（新增/重命名/删除/层级配置）注入 morph 菜单可被音序器使用；旧分类数据自动迁移；修复分配后无法试听
- 2026-08-29: 客户端新增"采样管理"（自定义采样开放到客户端）：上传/试听/重命名/删除/分类，localStorage 元数据 + IndexedDB 音频 Blob 持久化，分类后作为新音层注入音序器；移除 index.html 中 admin-loader.js 引用（admin-loader.js 文件保留）
- 2026-08-26: 完成 Git 归档（beta 分支 c1d5432），删除 .reveal-backup 备份文件
- 2026-08-26: 整理项目文档，管理端完善计划细化（节奏面板照搬客户端界面 / 音频交互优化 / 保存导出优化）
