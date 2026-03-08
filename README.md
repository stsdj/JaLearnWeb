# JaLearnWeb (日语学习平台)

基于 **React Router v7** 和 **React 19** 构建的现代化日语学习 Web 平台。融合了极简设计与企业级代码规范，致力于为日语学习者提供全方位、智能化的学习体验。

## ✨ 核心功能 (Features)

平台提供丰富的日语学习模块：

- 🏠 **首页模块 (Home & Catalog)**: 学习概览与课程/学习目录导航。
- 🤖 **智能对话 (JaChat)**: 提供模拟日语对话环境，提升实战交流能力。
- 🎭 **情景模拟 (Role Play)**: 沉浸式的情景角色扮演，针对特定场景进行口语训练。
- 🗣️ **跟写训练 (Shadowing)**: 经典的“影子跟写”训练法，提高日语识别、拼写的能力。
- 🎧 **听读学习 (Listen & Read)**: 结合听力和阅读的综合性素材训练。
- 📖 **词汇学习 (Lexicon)**: 专属的词库浏览与记忆模块。
- ✍️ **语法润色 (Grammar Polish)**: 智能检测并润色用户的日语作文或句子语法。
- 📝 **学习笔记 (Notes)**: 内置基于 Tiptap 的富文本编辑器，随时记录学习心得。
- 🌍 **翻译助手 (Translate)**: 便捷的随身翻译工具。
- 🔍 **智能搜索 (Search)**: 全站知识与词库搜索检索。

## 🛠 技术栈 (Tech Stack)

### 核心框架

- [React 19](https://react.dev/)
- [React Router v7](https://reactrouter.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite 6](https://vitejs.dev/)

### UI 与样式

- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) / [Radix UI](https://www.radix-ui.com/)
- [Lucide React](https://lucide.dev/)

### 状态管理与数据请求

- [Zustand](https://zustand-demo.pmnd.rs/)
- [ahooks](https://ahooks.js.org/)
- [Axios](https://axios-http.com/)

### 表单与校验

- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)

### 工具与增强

- [@tiptap/react](https://tiptap.dev/)
- [Marked](https://marked.js.org/)
- [Sonner](https://sonner.emilkowal.ski/)

### 工程化与代码规范

- **ESLint** + **Stylelint** + **Prettier** 全方位代码校验与格式化
- **Husky** + **Commitlint** 规范 Git 提交工作流

## 📂 项目结构 (Project Structure)

```text
app/
├── api/            # 接口请求中心 (Axios 实例与接口定义)
├── components/     # 全局公共组件 (包含 shadcn ui 组件、业务基础组件)
├── hooks/          # 自定义 React Hooks
├── layouts/        # 页面布局组件
├── lib/            # 工具库配置与二次封装 (如 utils 导出)
├── routes/         # 页面路由视图组件 (基于 React Router 约定式或配置式路由)
├── services/       # 业务逻辑服务层
├── store/          # 全局状态管理 (Zustand Stores)
├── styles/         # 全局样式文件 (Tailwind CSS 入口等)
├── types/          # TypeScript 类型定义声明文件
├── utils/          # 纯函数通用工具库
└── root.tsx        # 应用根组件 (Root Layout & Providers)
```

## 🚀 快速上手 (Getting Started)

### 环境要求

- Node.js >= 20

### 安装依赖

```bash
npm install
```

### 开发环境运行

```bash
npm run dev
```

启动后，访问浏览器打开控制台输出的本地地址 (通常为 `http://localhost:5173`)。

### 构建与生产环境运行

```bash
# 执行类型检查并构建生产环境产物
npm run build

# 预览生产环境构建结果
npm run start
```
