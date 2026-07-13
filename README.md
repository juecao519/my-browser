# MyBrowser — AI Agent Browser

> 将大语言模型（LLM）能力深度集成到浏览器中的桌面应用程序。

## 快速开始

```bash
# 安装依赖
pnpm install

# 开发模式
pnpm dev          # 构建前端 + 启动 Electron
pnpm dev:web      # 仅启动前端开发服务器
pnpm dev:electron # 仅启动 Electron（需先构建前端）

# 构建与打包
pnpm build        # 构建生产版本
pnpm package      # 打包为可执行文件
```

## 技术栈

| 层 | 技术 |
|------|------|
| 桌面框架 | Electron 33 |
| 前端 | React 19 + TypeScript + Vite 6 |
| 样式 | Tailwind CSS 4 + 毛玻璃 (Glassmorphism) |
| 状态管理 | Zustand 5 |
| 后端 | Express (运行在 Electron 主进程) |
| 数据库 | SQLite (sql.js) |
| AI | OpenAI / Ollama 兼容 API |
| 拖拽 | dnd-kit |
| UI | Radix UI + Lucide Icons |

## 项目结构

```
my-browser/
├── electron/        # Electron 主进程
│   ├── main.cjs     # 入口
│   ├── preload.cjs  # 预加载脚本
│   ├── api-server.cjs # 本地 API 服务
│   ├── database.cjs # SQLite 数据库
│   ├── ipc-handlers.cjs # IPC 通信
│   └── shortcuts.cjs # 全局快捷键
├── src/             # 前端渲染进程
│   ├── components/  # UI 组件
│   │   ├── browser/ # 标签栏、地址栏、WebView
│   │   ├── chat/    # AI 对话面板
│   │   ├── favorites/ # 收藏系统
│   │   ├── skills/  # 妙招/技能
│   │   └── settings/ # 设置
│   ├── stores/      # Zustand 状态
│   ├── hooks/       # 自定义 Hooks
│   └── services/    # API 调用层
├── agent/           # Agent 模块
│   ├── orchestrator.ts # 任务编排器
│   ├── planner.ts   # 任务规划器
│   └── tools/       # 工具集
└── shared/          # 共享类型和常量
```

## 功能一览

- [x] 浏览器核心（标签页/地址栏/WebView）
- [x] AI 对话系统（流式响应/工具调用/上下文感知）
- [x] Agent 任务模式（任务规划/工具执行/ReAct 循环）
- [x] 知识管理（收藏/妙招/设置）
- [x] 全局快捷键（12 个）
- [x] 毛玻璃视觉效果
- [x] 智能标签管理（拖拽/分组/固定）
- [x] API 代理（OpenAI / Ollama / 自定义端点）
- [x] 数据管理（SQLite 持久化）
