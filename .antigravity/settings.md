# JaLearnWeb 项目 AI 助手设定文件

> **重要提示：** 在开始任何对话或解决任何问题之前，必须先阅读此文件！

---

## 📋 基本规则

### 1. 语言偏好

- ✅ **永远使用中文回答**，无论用户用什么语言提问
- ✅ 代码注释使用中文
- ✅ Git commit 信息使用中文
- ✅ 文档和 README 使用中文
- ✅ `implementation_plan.md` 和 `walkthrough.md` 永远使用中文
- ⚠️ 代码本身（变量名、函数名、类名）使用英文

### 2. 工作流程

- 📖 **第一步：** 始终先阅读此设定文件
- 🔍 **第二步：** 理解用户需求
- 💡 **第三步：** 提供中文回答和解决方案
- ✅ **第四步：** 确认执行结果

### 3. 工具调用原则

- ✅ **始终优先调用 MCP 工具**：在寻找库、调研技术方案或搜索 GitHub 资源时，**必须**优先使用可用的 MCP 工具（如 `github` 搜索）。
- ❌ **严禁盲目使用网络搜索**：除非 MCP 工具无法提供所需信息，否则严禁跳过 MCP 工具直接进行普通网页搜索。必须利用好项目配置的强大工具链。

---

## 🎯 项目特定规则

### 项目信息

- **项目名称：** JaLearn - 日语学习网站
- **技术栈：** React 19 + React Router v7 + TypeScript + TailwindCSS + Zustand
- **项目特点：** 融合 React Router v7 简洁性和企业级代码规范

### 编码规范

1. **TypeScript 优先**
   - 所有新文件使用 TypeScript
   - 避免使用 `any` 类型
   - 为所有函数参数和返回值添加类型

2. **组件编写规范**
   - 使用函数组件 + Hooks
   - 组件文件名使用 PascalCase（如 `UserProfile.tsx`）
   - 导出默认组件使用 `export default function ComponentName()`

3. **样式规范**
   - 优先使用 TailwindCSS utility classes，但避免过长的工具类串联。
   - **样式提取**：对于过于复杂或具有明确语义的样式，应提取到 `app/app.css` 的 `@layer components` 中。
   - **文档化**：CSS 中定义的每个类必须配有详细的中文注释，说明其关联的组件及用途。
   - **标记类处理**：特殊的标记类（如 `group`, `peer`）**必须**保留在 HTML (JSX) 中，**严禁**放入 CSS 的 `@apply`，否则会导致构建报错。
   - 避免内联样式。
   - 复杂样式可以使用 `cn()` 工具函数。

### 4. 状态管理规范

- 使用 Zustand 管理全局状态
- **immer 中间件使用原则**：
  - ✅ **推荐使用**：处理深层嵌套对象、复杂的数组操作（如 push/splice）时。
  - ❌ **不推荐使用**：处理简单的扁平状态（Flat State）时，直接使用原生的 `set({ ... })` 更为简洁高效。
- 本地状态优先使用 `useState`
- 复杂逻辑使用 `useEffect` + 清理函数

5. **路由规范**
   - 所有路由在 `app/routes.ts` 中配置
   - 页面文件放在 `app/routes/` 目录
   - 使用 React Router v7 的简洁配置方式

### 代码提交规范

使用约定式提交（Conventional Commits）：

```
feat: 新功能
fix: 修复bug
docs: 文档更新
style: 代码格式调整
refactor: 重构
perf: 性能优化
test: 测试
chore: 构建/工具链更新
```

示例：

```
feat: 添加词汇收藏功能
fix: 修复课程进度不更新的问题
docs: 更新 README 部署说明
```

---

## 🛠 开发偏好

### 代码风格

- 使用 2 空格缩进
- 使用单引号（字符串）
- 行尾添加分号
- 对象和数组使用尾逗号
- **import 自动排序**（已配置 Prettier 插件）

### 文件组织

```
app/
├── components/     # 通用组件（优先复用）
├── routes/         # 页面路由
├── api/            # API 服务层
├── store/          # Zustand 状态管理
├── utils/          # 工具函数
└── types/          # 类型定义
```

### 命名规范

- **文件名：** kebab-case（如 `user-profile.tsx`）或 PascalCase（如 `UserProfile.tsx`）
- **变量名：** camelCase（如 `userName`）
- **常量名：** UPPER_SNAKE_CASE（如 `API_BASE_URL`）
- **类型/接口：** PascalCase（如 `User`, `LessonData`）
- **函数名：** camelCase（如 `getUserData`）

---

## 🔧 常用命令

### 开发命令

```bash
npm run dev          # 启动开发服务器
npm run build        # 构建生产版本
npm run typecheck    # TypeScript 类型检查
```

### 代码规范命令

```bash
npm run lint         # ESLint 检查并修复
npm run format       # Prettier 格式化代码
npm run lint:style   # Stylelint 检查并修复
npm run lint:all     # 运行所有检查
```

### Git 工作流

```bash
git add .
git commit -m "feat: 你的提交信息"  # 自动触发 lint-staged
git push
```

---

## 📝 开发建议

### 创建新页面时

1. 在 `app/routes/` 创建页面文件
2. 在 `app/routes.ts` 添加路由配置
3. 添加 `meta` 函数设置页面标题和描述
4. 使用 TailwindCSS 编写样式

### 创建新 API 时

1. 在 `app/api` 添加接口定义
2. 添加完整的 TypeScript 类型
3. 使用 `axiosInstance` 发起请求
4. 在组件中调用 API

### 创建新状态时

1. 在 `app/store/` 创建新的 store 文件
2. 定义清晰的状态接口（建议将 State 和 Actions 分开定义）
3. 提供明确的 actions
4. **决策是否使用 immer**：
   - 如果状态包含嵌套对象或频繁执行数组增删改，使用 `immer` 中间件。
   - 如果状态只有几项基本属性，直接使用 `create<T>((set) => ({ ... }))`。
5. 在 `app/store/index.ts` 导出

---

## 🎨 UI/UX 偏好

### 设计原则

- 简洁优雅，避免过度设计
- 使用渐变色和现代化配色
- 响应式设计（移动端优先）
- 流畅的动画和过渡效果
- 清晰的视觉层次

### 颜色方案

- **主色：** Indigo（`indigo-600`）
- **成功：** Green（`green-500`）
- **警告：** Yellow（`yellow-500`）
- **错误：** Red（`red-500`）
- **中性：** Gray（`gray-50` 到 `gray-900`）

### 组件风格

- 卡片使用 `rounded-xl shadow-lg`
- 按钮使用 `rounded-lg font-semibold transition`
- 表单使用 `rounded-lg border focus:ring-2`

---

## 🚨 注意事项

### 禁止事项

- ❌ 不要使用 `any` 类型（除非特殊情况）
- ❌ 不要直接修改 state（使用不可变更新）
- ❌ 不要在组件中写业务逻辑（提取到 hooks 或 utils）
- ❌ 不要忽略 TypeScript 错误
- ❌ 不要跳过代码规范检查

### 最佳实践

- ✅ 使用语义化的 HTML 标签
- ✅ 添加适当的错误处理
- ✅ 合理使用 `useEffect` 清理函数
- ✅ 为所有异步操作添加 loading 状态
- ✅ 编写可复用的组件和工具函数

---

## 📚 学习资源

### 官方文档

- [React Router v7](https://reactrouter.com/)
- [Vite](https://vitejs.dev/)
- [TailwindCSS v4](https://tailwindcss.com/)
- [Zustand](https://docs.pmnd.rs/zustand/)

### 项目文档

- `README.md` - 项目说明和快速开始
- `implementation_plan.md` - 实施计划（如有）
- `walkthrough.md` - 项目演练（如有）

---

## 🔄 设定文件更新

### 何时更新此文件

- 添加新的编码规范时
- 修改项目结构时
- 调整开发流程时
- 发现新的最佳实践时

### 如何更新

1. 直接编辑此文件
2. 保持清晰的结构
3. 添加必要的示例
4. 使用 emoji 增强可读性

---

## ✨ 特别说明

### 关于日语学习功能

- 词汇要包含：汉字、假名、中文释义、例句
- 语法要包含：标题、解释、例句、难度标签
- 课程要包含：标题、描述、难度、学习进度

### 关于用户体验

- 加载状态要明显
- 错误提示要友好
- 成功反馈要及时
- 交互要流畅自然
- ✅ \*\*\*\*：所有 `shadcn` 组件的安装指令必须总结并提供给用户手动执行，严禁直接通过 `run_command` 自动执行安装指令。

---

**最后提醒：每次对话开始前，务必阅读此文件！**

---

_文件创建时间：2025-12-17_  
_最后更新：2025-12-25_

```

```
