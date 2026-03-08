## 功能：日语听读页 (Japanese Listen/Read Page)

## 所需组件：

- **布局结构**：
  - 可调整大小的布局（可选，适合双列）或 Flex 布局
  - `Sidebar` (侧边栏 - 现有全局组件)
  - `Header` (页头 - 现有全局组件)

- **听力列表面板 (左侧栏)**：
  - `Card` (卡片容器)
  - `Input` (搜索输入框) + 搜索图标
  - `Button` (筛选按钮：动漫/新闻) 或 `Tabs` (标签页)
  - `ScrollArea` (列表滚动区域)
  - `Avatar` / `Image` (缩略图)
  - `Badge` (分类标签)

- **播放器区域 (右侧栏 - 上部)**：
  - `AspectRatio` (视频容器，通常为 16:9)
  - `Slider` (进度条)
  - `Button` (播放、暂停、音量、设置、全屏按钮)
  - `Tooltip` (按钮提示)
  - `DropdownMenu` (播放速度选择)
  - 图标 (使用 Lucide 或 Material Symbols)

- **文本区域 (右侧栏 - 下部)**：
  - `Card` (卡片容器)
  - `ScrollArea` (文本滚动区域)
  - `Separator` (分隔线 - 可选)
  - 排版 (`h3`, `p`)

## 组件层级：

```
Page (路由: /listen-read)
├── Header (全局)
├── Sidebar (全局)
└── Main Content (Flex Row)
    ├── LeftPanel (听力列表) [宽度: ~384px / 400px]
    │   └── Card
    │       ├── Header ("听力列表", 计数 Badge)
    │       ├── SearchBar (Input + Icon)
    │       ├── FilterTabs (Buttons)
    │       └── ListContent (ScrollArea)
    │           ├── ListItem (选中态)
    │           └── ListItem (标准态)
    └── RightPanel (播放器与文本) [Flex: 1]
        ├── HeaderInfo (Flex Row)
        │   ├── Tags & Title (标签与标题)
        │   └── ActionButton (收藏/书签)
        ├── PlayerContainer (AspectRatio)
        │   ├── VideoOverlay / Content (视频覆盖层)
        │   ├── CenterPlayButton (居中播放按钮)
        │   └── ControlsOverlay (底部控制栏)
        │       ├── ProgressSlider (进度条)
        │       └── ControlBar (时间, 倍速, 工具栏)
        └── ScriptContainer (Card)
            ├── Header ("听力文本", 选项)
            └── ScriptScrollArea
                ├── ScriptLine (日文)
                └── ScriptLine (中文翻译)
```

## Shadcn/Registry 映射 (MCP 验证通过):

- **Card**: `ui/card` (已安装)
- **Button**: `ui/button` (已安装)
- **Input**: `ui/input` (已安装)
- **Badge**: `ui/badge` (已安装)
- **ScrollArea**: `ui/scroll-area` (已安装)
- **Slider**: `ui/slider` (已安装，MCP 验证存在: `@shadcn/slider`)
- **AspectRatio**: `ui/aspect-ratio` (需安装，MCP 验证存在: `@shadcn/aspect-ratio`)
- **Separator**: `ui/separator` (已安装)
- **Dialog/Sheet**: (已安装，视需使用)
- **DropdownMenu**: `ui/dropdown-menu` (已安装)
