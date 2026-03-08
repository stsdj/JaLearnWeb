## Feature: Japanese Shadowing (影子跟写)

## Components Required (所需组件):

- card (容器/卡片)
- button (按钮/控制器)
- input (输入框)
- scroll-area (滚动区域/列表容器)
- progress (进度条)
- badge (徽章/状态标签)
- slider (滑块/音量进度控制 - 逻辑需要，尽管 HTML 未显式展示)
- separator (分隔线)
- sonner (通知/Toast)

## Component Hierarchy (组件层级):

ShadowingPage (跟写页面) ├── PlayListPanel (侧边待播清单 - 420px) │ └── ScrollArea │ ├── PlayItem (Card + Progress 正在播放项) │ ├── QueueItem (Card 待播项) │ └── ImportButton (Button) └── PracticePanel (练习主区域) ├── Header (标题栏) ├── Stage (核心练习区) │ ├── LyricsDisplay (歌词/文本展示 - 支持 <ruby> 标签) │ ├── TypingInput (Input - 罗马音输入) │ │ └── ValidationIcon (图标) │ └── FeedbackCard (Card - 结果反馈) │ ├── ScoreDisplay (Custom Circular Progress - 包含 SVG) │ ├── Message (评价文案) │ ├── StatBadges (Badge - 速度/准确率) │ └── ReplayButton (Button) └── ControlBar (底部控制栏) ├── PreviousButton (Button) ├── PlayButton (Button) - _替代原有的键盘大按钮位置，或保持标准播放控制布局_ └── NextButton (Button)

## Note (备注):

- 移除了原型图右下角的大号蓝色键盘图标按钮。
- 左侧列表包含进度条 (`Progress`)。
- 中间反馈卡片包含自定义环形进度条 (`SVG`)，需在 React 中实现或引入相应库。
- 文本显示需要特殊的 Ruby排版样式。
