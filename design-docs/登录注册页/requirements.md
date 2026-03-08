# 功能: 登录注册页 (Login & Registration Page)

## 概述

创建一个现代、美观的登录和注册页面，包含品牌视觉展示和功能性表单。支持响应式布局，在桌面端采用双列布局，在移动端采用单列布局。

## 所需组件 (shadcn/ui):

- **Tabs** (用于切换“注册”和“登录”表单)
- **Card** (表单的容器)
- **Form** (表单验证和状态管理)
- **Input** (用户名和密码输入)
- **Label** (表单字段标签)
- **Checkbox** (同意条款和隐私政策)
- **Button** (提交按钮)
- **Badge** (用于左侧视觉区域的装饰性标签)

## 组件层级结构:

```text
LoginRegisterPage (Container)
├── Nav (Navigation Bar)
│   ├── Logo
│   └── "首页" Link
└── MainContent (Grid Layout)
    ├── LeftSection (Visual)
    │   ├── DecorativeCard (Gradient Mesh Background)
    │   │   ├── Badge ("おっす")
    │   │   └── Badge ("こんにちは")
    │   ├── Title ("更快掌握 日语")
    │   └── Description ("加入2000万学习者的行列...")
    └── RightSection (Form)
        └── Card
            ├── Tabs
            │   ├── TabList (注册, 登录)
            │   ├── TabContent (注册表单)
            │   │   └── Form
            │   │       ├── Label + Input (用户名 + Person Icon)
            │   │       ├── Label + Input (密码 + Lock Icon)
            │   │       ├── Checkbox (同意条款)
            │   │       └── Button (创建账户)
            │   └── TabContent (登录表单)
            │       └── Form
            │           ├── Label + Input (用户名)
            │           ├── Label + Input (密码)
            │           └── Button (登录)
            └── "已有账户? 登录" / "没有账户? 注册" Toggle Link
```

## 设计细节:

- **配色方案**:
  - Primary: `#1d8cf8` (活力蓝)
  - Secondary: `#00f2c3` (薄荷绿)
  - 背景: 网格渐变 (Mesh Gradient)
- **字体**:
  - 主要: `Noto Sans SC`
  - 日语: `M PLUS Rounded 1c`
- **交互**:
  - 表单验证反馈。
  - 暗色模式适配。
  - 按钮悬浮和点击特效（Scale transform）。
- **图标**: 使用 `Lucide-React` (或其他配套图标库) 替换原型中的 Material Icons。
