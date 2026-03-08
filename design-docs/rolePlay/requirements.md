# 角色扮演功能需求文档

## 功能概述

本功能是一个日语学习角色扮演对话界面，用户可以与AI进行场景化的日语对话练习。界面模拟真实的对话场景（如餐厅点餐），AI会以日语回复并附带中文翻译，用户可以选择预设回复或自行输入。

## 参考图分析

![参考图](file:///C:/Users/ry/.gemini/antigravity/brain/c7870a99-05cf-4498-992a-d8489926661d/uploaded_media_1770193557445.png)

---

## 界面元素分解

### 1. 顶部标题栏

- **场景标题**: "在餐厅点餐"
- **切换场景按钮**: 蓝色圆角按钮 "切换场景"

### 2. 对话区域

- **时间戳**: "对话开始于 14:30"
- **AI消息气泡** (左侧):
  - 店员图标 (绿色背景方块图标)
  - 日语消息 (大字体)
  - 中文翻译 (小字体、灰色)
- **用户消息气泡** (右侧):
  - 绿色背景
  - 用户头像
  - 用户发送的日语文本

### 3. 输入区域

- 圆角输入框
- 发送按钮 (蓝色圆形，箭头图标)

---

## 所需组件

| 组件名称    | 来源    | 用途                   |
| ----------- | ------- | ---------------------- |
| button      | @shadcn | 切换场景按钮、发送按钮 |
| card        | @shadcn | 消息气泡容器           |
| input       | @shadcn | 用户输入框             |
| avatar      | @shadcn | 用户头像、AI店员图标   |
| scroll-area | @shadcn | 对话区域滚动           |
| badge       | @shadcn | 场景标签 (可选)        |

---

## 组件层级结构

```
RolePlayPage (Web Layout)
├── ChatContainer (主容器 - 左右布局或 Tab 切换?)
│   ├── SceneTabs (场景切换 Tab - 顶部或独立区域)
│   │   └── TabList (获取 store.sceneList)
│   │
│   └── ChatArea (对话主区域 - 模仿 JaChat 样式)
│       ├── MessageList (ScrollArea - 蓝色/白色气泡，间距一致)
│       │   ├── MessageItem (AI - bot-message-container)
│       │   └── MessageItem (User - message-bubble-user)
│       │
│       └── ChatInput (ChatInput - 底部悬浮/固定)
```

---

## 自定义组件需求

### 1. ChatHeader

- 显示当前场景名称
- 提供切换场景的按钮

### 2. MessageItem

- 支持两种布局：AI (左侧) 和用户 (右侧)
- AI消息显示图标 + 日语 + 中文翻译
- 用户消息只显示日语 + 头像

### 3. ChatInput

- 包含输入框和发送按钮
- 支持键盘回车发送

---

## 样式规范

### 颜色

| 名称       | 色值              | 用途             |
| ---------- | ----------------- | ---------------- |
| primary    | var(--primary)    | 主按钮、发送按钮 |
| secondary  | var(--secondary)  | 辅助颜色         |
| muted      | var(--muted)      | 文本颜色         |
| background | var(--background) | 背景色           |

### 布局与样式 (参考 JaChat)

- 容器: flex flex-col h-full relative overflow-hidden
- 消息列表: p-4 flex-1
- 用户气泡: bg-blue-500 text-white rounded-[18px 18px 0 18px]
- AI气泡: flex gap-3 items-start
- 输入框: 底部悬浮或固定，类似 JaChat 的圆角设计

### 数据源

- 场景列表: `useChatStore.getState().getSceneList()`
- 数据结构:
  ```json
  "data": [
      { "id": 1, "scenarioTitle": "...", "scenarioDescription": "..." },
      { "id": 2, "scenarioTitle": "...", "scenarioDescription": "..." }
  ]
  ```

---

## 文件结构

```
app/
├── components/
│   └── rolePlay/
│       ├── ChatHeader.tsx       # 顶部标题栏
│       ├── MessageItem.tsx      # 单条消息组件
│       ├── MessageList.tsx      # 消息列表
│       └── ChatInput.tsx        # 输入区域
│
├── routes/
│   └── rolePlay.tsx             # 主页面路由
│
└── styles/
    └── modules/
        └── rolePlay.css         # 样式文件
```

---

## 安装命令

```bash
npx shadcn@latest add button card input avatar scroll-area badge
```
