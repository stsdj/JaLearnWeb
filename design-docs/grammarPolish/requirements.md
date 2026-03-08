# Grammar Polish 需求文档

## 功能描述

这是一个日语语法润色工具，用户输入日语文本，AI 对其进行分析，提供润色后的文本、错误纠正和评分。

## 界面结构

参考设计图，界面分为左右两栏：

### 左栏：输入区

- **标题**：输入日语原句
- **文本区域**：大号文本框，供用户输入需要润色的日语内容。
- **操作按钮**：
  - 清空内容 (Button)
  - 开始分析 (Button, Primary)

### 右栏：分析结果

包含以下几个部分，按垂直顺序排列：

1.  **原句展示**
    - 显示用户输入的原始文本。
2.  **润色**
    - 显示 AI 润色后的文本。
3.  **错误点**
    - 列表展示具体的拼写或语法错误。
    - 每个错误点包含：序号、错误类型、修正建议、解释。
4.  **评价**
    - 整体评价（如“整体不错”）。
    - 具体的点评建议。

## 所需组件

根据 shadcn 注册表：

- **Card**: 用于包裹各个结果区块（原句、润色、错误点、评价）。
- **Textarea**: 用户输入区域。
- **Button**: 提交和清空按钮。
- **Badge**: 用于显示评分等级或错误标签。
- **ScrollArea**: 如果内容较长，用于滚动显示。
- **Separator**: 分隔不同区域。
- **Skeleton**: 分析加载状态时的占位符。

## 组件层级

```
GrammarPolish (Page/Container)
├── LeftPanel (Input Section)
│   ├── Header
│   ├── Textarea (Input)
│   └── ActionButtons
│       ├── Button (Clear)
│       └── Button (Analyze)
└── RightPanel (Result Section)
    ├── ResultCard (Original Text)
    ├── ResultCard (Polished Text)
    ├── ResultCard (Error List)
    │   └── ErrorItem[]
    └── ResultCard (Evaluation)
```

## 注意事项

- 文档和 UI 注释必须使用中文。
- 样式需匹配现有系统风格（圆角、阴影、配色）。
