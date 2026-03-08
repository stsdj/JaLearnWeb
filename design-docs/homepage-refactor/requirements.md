# Feature: 首页组件化重构 (Homepage Refactor)

## 目标 (Goals)

将现有的 `home.tsx` 逻辑进行模块化拆解，提高代码可读性和可维护性。参考 `auth` 功能的设计模式，将核心模块放入 `app/features/home`。

## 所需组件 (Components Required)

基于 `shadcn/ui`：

- **Card**: 用于统计卡片和推荐卡片容器。
- **Input**: 用于搜索框。
- **Button**: 用于搜索提交和“继续学习”按钮。
- **Badge**: 用于难度标签 (N3/N4) 和类型标签 (听力/阅读)。

## 模块划分 (Module Breakdown)

### 1. 搜索模块 (HomeSearch)

- **职责**: 处理关键词输入和搜索提交。
- **UI 元素**: 药丸状容器、搜索图标、Input、提交按钮。

### 2. 统计模块 (HomeStats)

- **职责**: 展示用户的核心学习数据指标。
- **UI 元素**: 4 路 Grid 布局，StatsCard 子组件。

### 3. 推荐模块 (HomeRecommendations)

- **职责**: 展示“为你推荐”的内容列表。
- **UI 元素**: 标题区 (Sparkles 图标)、3 路卡片网格。
- **子类型**: 词汇卡片、媒体卡片、阅读卡片。

## 组件层级 (Component Hierarchy)

Home (Page) └── Layout Container ├── Header (Title + Logo) ├── Search Module ├── Greeting Section ├── Stats Module │ └── StatsCard (x4) └── Recommendations Module ├── Header └── Grid ├── VocabularyCard ├── MediaCard └── ReadingCard

## 目录结构 (File Structure)

```
app/features/home/
├── components/
│   ├── home-search.tsx
│   ├── home-stats.tsx
│   └── home-recommendations.tsx
└── index.ts (导出所有组件)
```
