## Feature: 智能翻译页 (Intelligent Translate Page)

根据原型 `prototype/智能翻译页/screen.png` 和 `code.html` 进行需求分析。

## Components Required:

### Core UI Components (Shadcn/UI):

- **Card**: 用于包裹输入区域、结果区域和历史记录项。
- **Button**: 用于操作按钮（翻译、切换语言、复制、播放等）。
- **Textarea**: 用于文本输入。
- **Tabs (or Custom Tab Switcher)**: 用于切换 "文本" (Text) 和 "图片" (Image) 输入模式。
- **ScrollArea**: 用于历史记录列表和主内容区域的滚动。
- **Separator**: 用于分隔区域（如有需要）。
- **Tooltip**: 用于图标按钮的提示（粘贴、清除等）。
- **Avatar**: 用于历史记录或用户头像（如果需要显示）。

### Icons (Lucide-React equivalents):

- `ArrowRightLeft` (Swap languages)
- `Keyboard` (Text input mode)
- `Image` (Image input mode)
- `ClipboardPaste` (Paste)
- `X` (Clear)
- `Languages` / `Sparkles` (Translate Action)
- `Volume2` (TTS)
- `Copy` (Copy result)
- `Bookmark` (Save to collection)
- `ArrowRight` (History item arrow)
- `History` (Recent history header icon)

## Component Hierarchy:

```mermaid
graph TD
    Page[Translate Page]
    Header[Header Area]
    Main[Main Content Area]
    Sidebar[Right Sidebar (History)]

    Page --> Header
    Page --> Main
    Page --> Sidebar

    Header --> Title[Title: KanJi 智能翻译]
    Header --> LangSwitch[Language Switcher]

    LangSwitch --> BtnJP[Button: 日语]
    LangSwitch --> BtnSwap[Button: Swap]
    LangSwitch --> BtnCN[Button: 中文]

    Main --> InputCard[Input Area Card]
    Main --> ActionBtn[Translate Button]
    Main --> OutputCard[Output Area Card]

    InputCard --> Tabs[Mode Tabs: Text/Image]
    InputCard --> TextInput[Textarea]
    InputCard --> InputActions[Actions: Paste, Clear, Count]

    OutputCard --> OutputHeader[Header: Label + Actions]
    OutputCard --> ResultText[Translated Text]
    OutputCard --> Romaji[Romaji/Pinyin]
    OutputCard --> CoreVocab[Core Vocabulary (REMOVED per instruction)]

    OutputHeader --> BtnAudio[Audio]
    OutputHeader --> BtnCopy[Copy]
    OutputHeader --> BtnSave[Bookmark]

    Sidebar --> SideHeader[Recent History + View All]
    Sidebar --> HistoryList[ScrollArea List]
    HistoryList --> HistoryItem[Card: Source -> Target]
```

## Special Instructions:

1.  **Remove Core Vocabulary**: The "Core Vocabulary" section (highlighted in red in prototype) must be removed.
2.  **Visual Style**:
    - Use `oklch` colors as per prototype or fallback to project Tailwind variables.
    - Rounded corners (XL/Full).
    - Shadow effects for "premium" feel.
3.  **Layout**:
    - Responsive design (Sidebar hides on small screens? Prototype shows `hidden xl:flex` for right sidebar).
    - Main content flexible.
