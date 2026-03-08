# 实施计划 - 个性化词库页面 (Personalized Lexicon)

该计划旨在根据提供的原型图和代码，使用 React Router v7 和 shadcn/ui 组件库实现“个性化词库”管理页面。

## 1. 基础配置

- [ ] 在 `app/routes.ts` 中注册 `/lexicon` 路由。
- [ ] 确保所有必要的 shadcn 组件已安装（建议用户手动执行安装指令）。

## 2. 样式准备

- [ ] 在 `app/app.css` 中提取通用样式到 `@layer components`。
- [ ] 定义词库列表项、查看区域容器等样式。

## 3. 组件开发 (`app/features/lexicon/components/`)

- [ ] `LexiconSidebar`: 词库左侧文件/文件夹列表。
  - [ ] 使用 `FileText` 图标作为列表项图标（响应用户需求）。
  - [ ] 支持搜索、过滤、切换视图。
- [ ] `LexiconEmptyState`: 右侧主区域的空白状态提示。
  - [ ] 换一个更符合项目风格的高级图标（如 `LayoutTemplate` 或 `Sparkles`）。
- [ ] `LexiconHeader`: 顶部操作栏（如适用）。

## 4. 页面实现 (`app/routes/lexicon.tsx`)

- [ ] 采用响应式布局，处理移动端和桌面端的差异。
- [ ] 集成 `LexiconSidebar` 和主查看区域。
- [ ] 管理当前选中的词库文件状态。

## 5. 交互与细节

- [ ] 添加平滑的过渡动画。
- [ ] 确保符合项目整体的“活力与知性”设计风格。
