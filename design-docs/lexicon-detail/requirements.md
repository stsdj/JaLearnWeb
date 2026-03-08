## Feature: 词库详情页 (Lexicon Detail)

## Components Required:

- button (按钮：返回、编辑、过滤触发)
- dropdown-menu (下拉菜单：筛选单词/例句)
- scroll-area (滚动区域：展示内容列表)
- avatar (头像：展示用户信息)
- separator (分隔线：分割区域)
- badge (徽章：展示分类类型或标签)

## Component Hierarchy:

LexiconDetail ├── Header Section │ ├── Back Button (Button icon) │ ├── Info Area │ │ ├── Large Folder Icon │ │ ├── Title │ │ └── User Avatar + Name │ └── Actions │ └── Edit Button (Button icon - ONLY Edit) ├── Toolbar Section │ ├── Left: Label "默认 (共xx项)" (No arrow) │ └── Right: FilterDropdown (DropdownMenu) │ ├── Trigger (Button with "Filter" icon) │ └── Content (Items: "单词", "例句") └── Content Section (ScrollArea) └── List Items (Mapped) ├── Type Icon ├── Title └── Description
