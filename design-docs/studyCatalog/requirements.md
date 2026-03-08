# 学习目录页构建需求 (Study Catalog Requirements)

## 1. 概述

构建一个日语学习导航页，用于展示日语学习的层级目录。页面布局参考 "笔记页" (Notes Page)，分为左右两栏。

## 2. 页面布局

- **整体容器**: 全屏 Flex 布局，高度适配视口，去除默认 Padding (参考 `notes.tsx` 的 `-m-4`).
- **左侧侧边栏 (Sidebar)**:
  - 宽度固定 (参考 `note-sidebar`)。
  - 内容: 学习等级目录列表。
  - 列表项:
    - 0基础 (Zero Basics)
    - N5
    - N4
    - N3
    - N2
    - N1
- **右侧详情区 (Content Area)**:
  - 占据剩余空间 (`flex-1`).
  - 内容: 展示左侧选中目录对应的详细内容列表（如课程、语法点、词汇书等）。
  - 初始状态: 选中默认等级（如 0基础）或显示空白/引导状态。

## 3. 功能需求

- **目录切换**: 点击左侧等级，右侧刷新显示对应等级的内容。
- **选中状态**: 左侧当前选中的等级高亮显示。
- **响应式**: (可选) 移动端适配 (暂时优先 PC 端布局，参考 Note 页)。

## 4. 技术实现

- **路由**: `app/routes/studyCatalog.tsx`
- **组件**:
  - `app/components/studyCatalog/study-catalog-sidebar.tsx`
  - `app/components/studyCatalog/study-catalog-content.tsx`
  - `app/components/studyCatalog/study-catalog-layout.tsx` (可选)
- **状态管理**: 使用 Zustand (`studyCatalogStore`) 管理选中等级和数据。
- **样式**: 使用 Tailwind CSS 配合 `app/styles/modules/studyCatalog.css`。

## 5. 数据结构 (Mock)

目前暂无后端 API，需在前端 Mock 数据：

```typescript
type JLevel = '0基础' | 'N5' | 'N4' | 'N3' | 'N2' | 'N1';

interface CatalogItem {
  id: string;
  title: string;
  description: string;
  // ...
}
```
