## 功能：JaChat 界面

## 所需组件：

- **Card** (用于展示机器人富文本消息的容器)
- **Avatar** (用户和机器人的头像)
- **Button** (操作按钮：发送、音频、收藏、快捷回复)
- **Input** (聊天消息输入框)
- **Badge** (标签：如 "词汇辨析", "中级", "词汇")
- **ScrollArea** (聊天记录滚动区域 - 隐含)
- **Separator** (卡片或布局中的分割线)
- **Sheet** (如果需要侧边栏/抽屉，虽未在图中明确显示但可能需要)

## 组件层级：

JaChat (容器) ├── MessageList (消息列表 - ScrollArea) │ ├── UserMessage (用户消息) │ │ └── Bubble (蓝色气泡) │ ├── BotMessage (机器人消息) │ │ ├── Avatar (头像) │ │ └── Card (富文本内容卡片) │ │ ├── Header (头部 - 标签: "词汇辨析", 等级: "中级") │ │ ├── Content (内容 - "这是测试内容") │ │ ├── TipSection (提示区 - 黄色背景警告/框) │ │ └── Footer (底部 - 操作: 复制) │ └── BotMessage (加载状态) │ ├── Avatar (头像) │ └── LoadingIndicator (三个点加载动画) └── Footer (底部输入区) ├── QuickReplies (快捷回复 - 芯片/按钮) ├── Input (文本输入框) └── SendButton (发送按钮)
