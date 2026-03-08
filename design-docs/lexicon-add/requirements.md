## Feature: 新建词库弹窗 (Lexicon Add Dialog)

## 需求描述:

根据用户提供的参考图布局，构建一个用于新建词库或分类的弹窗。

- 去除参考图中的图标选择部分（图2部分）。
- 包含两个主要的输入字段：
  1. 名字 (categoryName)
  2. 类型 (categoryType)
- 底部包含“确定”和“取消”按钮。
- 遵循项目的视觉规范（玻璃拟态、圆角、TailwindCSS）。

## 核心组件:

- **Dialog**: 弹窗容器
- **Input**: 用于输入名字和类型
- **Label**: 输入框标签
- **Button**: 提交和取消操作
- **Form**: (可选，但推荐用于验证及状态管理)

## 组件层次结构:

Dialog └── DialogContent ├── DialogHeader │ └── DialogTitle (新建词库) ├── Form │ ├── FormField (名字) -> Label + Input │ ├── FormField (类型) -> Label + Input │ └── DialogFooter (操作按钮) │ ├── Button (取消) │ └── Button (确定)
