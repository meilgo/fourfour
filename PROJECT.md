# 🥁 Drum Machine - 项目文档

## 项目目标
Web 端鼓机音序器，核心功能已完成。未来计划上线移动端并实现营收。

## 技术栈
- **前端**: 纯 HTML5 / CSS3 / JavaScript（无框架）
- **音频**: 原生 Web Audio API（无 Tone.js 等第三方音频库）
- **部署**: Vercel（静态托管）
- **版本控制**: Git（main 稳定版 + beta 开发分支）
- **AI 开发工具**: DeepSeek Harness / OpenCode / Trae

## 项目进度
- [x] 核心鼓机音序器功能
- [x] 基础 UI 界面
- [x] 客户端"采样 & 鼓组管理"全屏界面（鼓组/通道/层级/采样四级编辑、采样库文件夹、拖拽分配、编辑会话保存）
- [x] 管理端（雏形，待完善）
- [ ] 打击模式（开发中）
- [ ] 体验优化
- [ ] 象限面板自动生成节奏
- [ ] 音频扒谱功能
- [ ] 账号系统
- [ ] 移动端适配
- [ ] 商业化部署

## 文件结构
```
📦 drum-machine/
├── 📁 .agents/                 # AI 工具配置
├── 📁 .trae/                   # Trae IDE 配置
├── 📁 plans/                   # 项目规划/文档
├── 📁 samples/                 # 音频样本文件
├── 📁 test/                    # 测试文件
│   ├── test.html
│   └── zoom-test.html
│
├── 📄 index.html               # 主页面入口
├── 📄 script.js                # 核心鼓机逻辑（音序器、音频引擎、交互、采样&鼓组管理）
├── 📄 style.css                # 主样式
├── 📄 data.js                  # 数据层：音色配置、预设节奏、样本映射
├── 📄 fullscreen-sample-manager.css  # 全屏"采样 & 鼓组管理"界面样式
│
├── 📄 admin.html               # 管理端页面
├── 📄 admin.js                 # 管理端逻辑
├── 📄 admin.css                # 管理端样式
├── 📄 admin-loader.js          # 管理端加载器
│
├── 📄 .gitignore
├── 📄 vercel.json              # Vercel 部署配置
├── 📄 skills-lock.json         # AI 工具技能配置
└── 📄 test.html                # 独立测试页
```

## 音频架构
- 使用原生 Web Audio API 直接控制音频图
- 样本加载：通过 `fetch` + `AudioBuffer` 解码
- 音序器调度：使用 `AudioContext.currentTime` 精确计时
- 无第三方音频库依赖

## 当前状态
核心功能约完成 80-90%。客户端"采样 & 鼓组管理"全屏界面基本完成；管理端已有雏形待完善，打击模式正在开发。界面细节：传输按钮 Reveal 高光闪现问题已修复（暂停时强制熄灭，script.js rev=157）。

## 技术约束
- 纯原生技术栈，无框架依赖
- 音频引擎自建，需自行处理精度、延迟、内存管理
- 高级功能实现建议：
  - **象限面板**：纯 JS 算法可行
  - **音频扒谱**：强烈建议引入 `Meyda.js` 或后端处理
- 需考虑后续移动端迁移成本
- iOS Safari 的 AudioContext 需要用户交互激活

## Git 工作流
- `main`: 稳定版本，可部署
- `beta`: 开发分支，当前工作分支
- 每次完成一个功能后本地 commit，不要堆积

## AI 工作流（减少 Token 消耗）
1. **一对话一任务**：每个对话只做一个功能点
2. **新对话开场白**：
   ```
   请读取 PROJECT.md 和 TODO.md 了解项目背景。
   当前任务：[具体任务名称]
   相关文件：[列出需要修改的文件]
   ```
3. **上下文只保留当下**：不回溯之前功能的实现细节
4. **需要历史信息时**：查看代码注释或本文档
