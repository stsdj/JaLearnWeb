## 功能: 全局侧边栏导航 (Global Sidebar Navigation)

## 需求描述:

为 JaLearnWeb 构建一个美观、实用且响应式的全局侧边栏导航。该侧边栏应包含项目 Logo、核心功能导航、用户个人资料入口，并支持在移动端自动切换为抽屉模式。

## 所需组件 (shadcn/ui):

- **sidebar**: 核心框架组件，提供侧边栏容器、分组、菜单项等。
- **avatar**: 用于底部用户个人资料展示。
- **dropdown-menu**: 用于用户个人资料的更多操作（如设置、退出登录）。
- **separator**: 用于分隔导航分组。
- **tooltip**: 当侧边栏缩小时显示菜单项名称。
- **sheet**: 用于移动端的响应式侧边栏。
- **breadcrumb**: 用于展示当前页面路径。
- **button**: 侧边栏折叠/展开的切换按钮。

## 组件层级结构:

```
SidebarProvider
├── Sidebar (Side="left", Collapsible="icon")
│   ├── SidebarHeader
│   │   └── Logo & Brand Name
│   ├── SidebarContent
│   │   ├── SidebarGroup (Main Navigation)
│   │   │   ├── SidebarGroupLabel
│   │   │   └── SidebarMenu
│   │   │       └── SidebarMenuItem -> SidebarMenuButton
│   │   └── SidebarGroup (Secondary/Settings)
│   └── SidebarFooter
│       └── User Profile (Avatar + Dropdown)
└── SidebarInset
    ├── Header
    │   ├── SidebarTrigger
    │   ├── Separator (vertical)
    │   └── Breadcrumb
    └── Main Content (Outlet)
```

## 细节规范:

- **Logo**: 使用 `public/Logo.png`。
- **主题**: 支持暗色/亮色模式适配。
- **响应式**: 大屏固定在左侧，小屏通过按钮触发 `Sheet`。
- **交互**: 菜单项激活状态高亮，悬浮有微动画。
