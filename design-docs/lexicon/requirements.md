## 功能特性：个性化词库 (Personalized Lexicon)

该页面允许用户管理自己的日语学习词库，包括查看、搜索、过滤和创建新词库。

## 组件需求：

- **sidebar**: 左侧主导航（复用现有组件或自定义渲染逻辑）
- **card**: 用于右侧详情区域的空白状态展示
- **button**: 各种交互操作（新建、过滤、切换视图）
- **input**: 搜索过滤功能
- **scroll-area**: 列表滚动容器
- **dropdown-menu**: 用于选择过滤和排序
- **avatar**: 用户头像或词库分类标识
- **separator**: 分隔线，区分不同区域
- **tooltip**: 悬停提示

## 组件层叠结构：

Main Layout ├── Sidebar (左侧导航) ├── Content Area (主内容区) │ ├── Lexicon List Sidebar (词库列表侧边栏) │ │ ├── Header (筛选、搜索、添加) │ │ └── ScrollArea (侧边词库项列表) │ │ └── Lexicon Item (包含文件图标) │ └── Main Viewer (右侧主查看区) │ └── Empty State (卡片形式，包含高级感图标，提示选择文件)
