<div align="center">
  <br/>
  <img src="https://img.icons8.com/fluency/96/artificial-intelligence.png" width="80"/>
  <h1>MyBrowser</h1>
  <p><strong>AI Agent Browser — 将 LLM 深度集成到 Electron 桌面浏览器</strong></p>
  <br/>
</div>

<p align="center">
  <img src="https://img.shields.io/badge/Electron-33-47848F?logo=electron&logoColor=white" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white" />
  <img src="https://img.shields.io/badge/Zustand-5-443E38" />
  <img src="https://img.shields.io/badge/license-MIT-green" />
</p>

---

## 📖 项目简介

**MyBrowser** 是一个将大语言模型（LLM）能力深度集成到浏览器中的桌面应用程序。它基于 Chromium 内核（通过 Electron），不仅是一个浏览器，更是一个**AI 助手**。

你可以在浏览网页的同时与 AI 对话，让 AI 帮你搜索、总结、翻译、生成文件、执行自动化任务。所有 AI 能力都可以在浏览上下文中直接使用。

### 核心特性

| 特性 | 说明 |
|------|------|
| 🖥️ **完整浏览器** | 标签页管理、地址栏、前进/后退/刷新、WebView 网页渲染 |
| 🤖 **AI 对话** | 侧边栏对话面板，支持流式输出，Markdown 渲染 |
| 🔍 **联网搜索** | AI 可搜索互联网获取实时信息 |
| 📄 **页面感知** | AI 自动读取当前页面的 URL、标题和正文内容 |
| ✂️ **选中文字** | AI 可感知你在网页上选中的文本 |
| 🧠 **Agent 模式** | 多步骤自动化任务：搜索→抓取→分析→生成报告 |
| ⚡ **妙招/技能** | 一键调用的 AI 模板：总结、翻译、提取要点、代码审查 |
| ⭐ **收藏系统** | 收藏网页、片段、对话，自动生成 AI 概述 |
| 🎨 **毛玻璃 UI** | 半透明磨砂玻璃设计风格，支持深浅主题 |
| ⌨️ **全局快捷键** | 12 个快捷操作，无需鼠标 |
| 🗄️ **本地数据** | SQLite 存储，所有数据在本地，隐私安全 |

---

## 🚀 快速开始

### 环境要求

- [Node.js](https://nodejs.org/) 18+（推荐 20+）
- [pnpm](https://pnpm.io/) 8+（`npm install -g pnpm`）
- [Git](https://git-scm.com/) 2.30+

### 安装与运行

```bash
# 克隆项目
git clone https://github.com/juecao519/my-browser.git
cd my-browser

# 安装依赖
pnpm install

# 启动（构建前端 + 启动 Electron）
pnpm dev
```

首次启动会自动：
1. ✅ 编译 React 前端 → 输出到 `dist/`
2. ✅ 启动 Electron 窗口
3. ✅ 初始化 SQLite 数据库（`mybrowser.db`）
4. ✅ 启动本地 API 服务（随机端口，仅监听 `127.0.0.1`）
5. ✅ 注册 19 个全局快捷键

---

## 🎮 使用指南

### 基本浏览

| 操作 | 方式 |
|------|------|
| 打开网页 | 地址栏输入 URL 后回车 |
| 搜索 | 地址栏输入关键词后回车（自动跳转 Google） |
| 新建标签页 | 点击标签栏 `+` 按钮，或 `Ctrl+T` |
| 关闭标签页 | 点击标签 `×` 按钮，或 `Ctrl+W`，或鼠标中键 |
| 后退/前进 | 地址栏左侧箭头按钮 |
| 刷新 | 地址栏刷新按钮 |

### AI 对话

1. 点击底栏 🤖 **AI 对话** 按钮（或按 `Ctrl+K`）
2. 右侧打开对话面板
3. 输入消息，Enter 发送，Shift+Enter 换行
4. AI 会自动感知当前页面 URL 和标题

**AI 能做什么：**
- 📝 回答知识性问题
- 🔍 联网搜索实时信息
- 📄 读取当前网页内容
- ✂️ 分析你选中的文字
- 🌐 翻译多语言内容
- 📊 总结长文、提取要点
- 💻 审查代码片段

### Agent 任务模式

输入包含以下关键词的任务会自动进入 Agent 模式：

> 生成文件、下载、创建、编写、代码、执行、打开网页、点击、输入、滚动、截图、自动化、批量

**示例任务：**
- "帮我搜索 Python 3.13 的新特性，总结成一篇 Markdown 报告"
- "打开百度搜索今天的新闻，提取头条标题"
- "帮我把这段代码保存到桌面"

Agent 会：规划步骤 → 按序执行 → 生成结果 → 在对话中展示执行过程。

### 妙招/技能

点击底栏 🧩 **妙招** 按钮，或对话中输入 `@技能名`：

| 技能 | 用途 |
|------|------|
| **总结此页面** | AI 自动阅读当前网页并生成摘要 |
| **翻译为中文** | 翻译选中文字或页面内容 |
| **提取要点** | 从长文中提取关键信息列表 |
| **代码审查** | 审查代码安全性、性能、可读性 |
| **写作助手** | 润色文字、优化表达 |

### 收藏

- **收藏页面**：点击地址栏 ⭐ 星标按钮，或 `Ctrl+D`
- **查看收藏**：点击底栏 🔖 **收藏** 按钮，或 `Ctrl+B`
- **AI 概述**：收藏后自动生成 AI 摘要

### 设置

点击底栏 ⚙️ **设置** 按钮：

| 设置项 | 说明 |
|--------|------|
| AI 模型 | 选择 GPT-4o / GPT-4.1 / 自定义端点 |
| API Key | 配置 OpenAI API Key |
| 搜索引擎 | Google / Bing / DuckDuckGo |
| 主题 | 深色 / 浅色 / 跟随系统 |
| 毛玻璃强度 | 滑块 0-100% |
| 标签栏布局 | 水平（顶部）/ 垂直（左侧） |
| 快捷键 | 查看所有快捷键列表 |
| 数据管理 | 导入 Chrome 数据 / 导出 JSON |

---

## ⌨️ 完整快捷键

| 快捷键 | 功能 |
|--------|------|
| `Ctrl+T` | 新建标签页 |
| `Ctrl+W` | 关闭当前标签页 |
| `Ctrl+Shift+T` | 恢复最近关闭的标签页 |
| `Ctrl+L` | 聚焦地址栏 |
| `Ctrl+K` | 打开/关闭 AI 对话面板 |
| `Ctrl+Shift+K` | 新建对话 |
| `Ctrl+D` | 收藏当前页面 |
| `Ctrl+B` | 切换收藏面板 |
| `Ctrl+Shift+A` | 进入 Agent 任务模式 |
| `Ctrl+1~9` | 切换到第 N 个标签页 |
| `Ctrl+Tab` | 切换到下一个标签页 |

---

## 🏗️ 项目架构

```
my-browser/
├── electron/                 # Electron 主进程
│   ├── main.cjs             # 应用入口
│   ├── preload.cjs          # 安全桥接
│   ├── browser-window.cjs   # 窗口管理
│   ├── api-server.cjs       # 本地 API 服务 (Express)
│   ├── database.cjs         # SQLite 数据库
│   ├── ipc-handlers.cjs     # IPC 通信
│   └── shortcuts.cjs        # 全局快捷键
├── src/                      # 前端渲染进程 (React + TypeScript)
│   ├── components/          # UI 组件
│   │   ├── browser/         # TabBar, AddressBar, WebView, NavigationBar
│   │   ├── chat/            # ChatPanel, MessageList, ChatInput
│   │   ├── favorites/       # FavoritesPanel, FavoriteItem
│   │   ├── skills/          # SkillsPanel
│   │   ├── settings/        # SettingsPanel
│   │   └── common/          # GlassPanel, Icon, Tooltip
│   ├── stores/              # Zustand 状态管理 (5 store)
│   ├── hooks/               # 自定义 Hooks (3 hooks)
│   ├── services/            # API 调用层 (ai/search/db)
│   └── styles/              # 全局 CSS (Tailwind + Glassmorphism)
├── agent/                    # Agent 模块
│   ├── orchestrator.ts      # 任务编排器 (Chat/Agent 路由)
│   ├── planner.ts           # 任务规划器
│   ├── context-manager.ts   # 上下文管理
│   └── tools/               # 工具集 (webSearch/webFetch/browserAction/fileGenerator/codeExecutor)
└── shared/                   # 共享类型和常量
    ├── types.ts
    ├── constants.ts
    └── ipc-channels.ts
```

---

## 🔧 技术栈

| 层 | 技术 | 用途 |
|------|------|------|
| 桌面框架 | Electron 33 | Chromium 内核桌面应用 |
| 前端框架 | React 19 + TypeScript 5.9 | UI 渲染 |
| 构建工具 | Vite 6 | 快速开发和生产构建 |
| 样式 | Tailwind CSS 4 + Glassmorphism | 毛玻璃 UI 设计 |
| 状态管理 | Zustand 5 | 轻量状态管理 |
| 后端 | Express 5 | 本地 API 服务 |
| 数据库 | SQLite (sql.js) | 本地数据持久化 |
| AI 接口 | OpenAI / Ollama 兼容 API | 大模型对话和工具调用 |
| UI 组件 | Radix UI + Lucide Icons | 无障碍交互组件 |
| 拖拽 | dnd-kit | 标签页拖拽排序 |

---

## 🛡️ 安全

- API Key 通过 Electron 安全存储
- 本地 API 仅监听 `127.0.0.1`，禁止外部访问
- WebView 启用 `webSecurity: true`
- Agent 代码执行在 Node.js vm 沙盒中进行
- 不自动执行破坏性操作，需要用户确认

---

## 📦 构建与发布

```bash
# 开发模式
pnpm dev              # 构建前端 + 启动 Electron
pnpm dev:web          # 仅启动前端开发服务器 (Vite)
pnpm dev:electron     # 仅启动 Electron

# 构建生产版本
pnpm build            # 前端构建

# 打包为可执行文件
pnpm package          # Windows → .exe, macOS → .dmg, Linux → .AppImage
```

---

## 📄 License

MIT © 2026 juecao519

---

<p align="center">
  <strong>MyBrowser</strong> — 让信息获取从「人找信息」进化为「信息找人」
</p>
