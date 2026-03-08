# Feature: 卡片学习页 (Card Learning Page)

## 需求描述

基于提供的原型构建一个日语卡片学习页，主要包含侧边搜索栏和右侧详细内容视图。

## 用户定制要求

- ❌ **移除卡片图片**：在右侧详细视图中，不再显示单词对应的示例图片。
- ❌ **移除释义右侧功能图标**：在“释义”栏目的标题右侧，移除“自定义”按钮和“切换/排序”图标。

## 所需组件 (Components Required)

以下是基于 `shadcn/ui` 的核心组件：

- **scroll-area**: 用于左侧搜索列表和右侧详细内容的滚动处理。
- **input**: 搜索框输入。
- **card**: 用于搜索结果条目和详细内容容器。
- **badge**: 用于显示单词难度（如 N5）和词性语义标签（如 名词）。
- **button**: 各种功能按钮（如 发音按钮、搜索类别切换）。
- **separator**: 模块间的横向分隔线。
- **accordion**: 用于“释义”模块，支持点击标题展开/收起例句。
- **tabs**: 用于搜索分类切换（综合、文法、例句、翻译）。

## 组件层级 (Component Hierarchy)

```
Layout (Main)
├── Sidebar (Search List)
│   ├── Search Input (Input)
│   ├── Category Tabs (Tabs)
│   └── ScrollArea
│       └── Result Items (Card)
└── Detail View (Main Content)
    └── ScrollArea
        └── Content Wrapper
            ├── Header (Title + Reading + Volume Button)
            │   └── Tags (Badge)
            ├── Simple Definition (Muted Background Box)
            └── Detailed Interpretations (Accordion)
                └── Examples List
                    └── Example Item (Text + Volume Button)
```

## 样式规范

- 布局：采用左右分栏布局，左侧侧边栏固定宽度，右侧内容区自适应。
- 文字样式：日语使用 `font-family: 'Noto Sans JP'`，中文使用 `font-family: 'Noto Sans SC'`。
- 动画：加载和切换时应有微弱的过渡效果。
