## 安装命令:

```bash
# 请手动运行以下命令 (如果尚未安装)
npx shadcn@latest add card input button badge separator avatar
```

## 组件研究详细记录:

### 1. 核心布局: Card

**文件路径**: `components/ui/card.tsx` **用法**: 主页的构建块，用于统计数据和推荐内容。

- **结构**: `Card` -> `CardHeader` (Title, Description) -> `CardContent` -> `CardFooter`。
- **自定义样式**:
  - **统计卡片**: 需要居中布局 (flex-col items-center)，图标背景色需自定义。
  - **推荐卡片**: 需要 hover 时的 `translate-y` 和 `shadow-lg` 效果。
  - **图片卡片**: 使用 `overflow-hidden` 配合 `img` 标签。

**参考代码 (统计卡片)**:

```tsx
<Card className="flex flex-col items-center gap-2 p-5 text-center transition-all hover:-translate-y-0.5 hover:shadow-md">
  <div className="flex size-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
    <Mic className="size-6" />
  </div>
  <div>
    <div className="text-2xl font-bold">92.5</div>
    <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground">平均分</div>
  </div>
</Card>
```

### 2. 交互式搜索: Input + Button

**组合模式**: 圆角搜索框 + 内部/外部按钮。为了实现原型中的大圆角效果，我们需要覆盖默认的 `rounded-md` 为 `rounded-full`。

**参考代码 (药丸搜索框)**:

```tsx
<div className="relative w-full max-w-2xl">
  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground">
    <Search className="size-6" />
  </div>
  <Input
    className="h-14 rounded-full border-2 pl-14 pr-16 text-lg shadow-sm hover:border-primary/50 focus-visible:ring-0 focus-visible:border-primary"
    placeholder="搜索日语词汇、语法或例句..."
  />
  <div className="absolute right-2 top-1/2 -translate-y-1/2">
    <Button size="icon" className="size-10 rounded-full shadow-md">
      <ArrowRight className="size-5" />
    </Button>
  </div>
</div>
```

### 3. 标签系统: Badge

**用法**: 标注难度 (N4/N3) 和类型 (听力/阅读)。

- **变体**: `secondary` (灰色背景), `outline` (边框), 或自定义 `className` 实现特定颜色背景。

**样式调整**:

- N4 标签: `bg-white/80 backdrop-blur text-red-500` (悬浮在图片上)
- 栏目标签: `bg-blue-100 text-blue-600` (如 "每日阅读")

### 4. 数据展示 Integration

需要定义 Mock 数据结构以驱动页面渲染。

```typescript
interface RecommendationItem {
  id: string;
  type: 'vocabulary' | 'media' | 'reading';
  level: string; // N1-N5
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  duration?: string;
  tag?: string;
}
```

### 5. 图标映射 (Material -> Lucide)

- temple_buddhist -> **无直接对应** (建议使用 `Languages` 或保持图片 Logo) -> 用户指定使用 `public/Logo.png`。
- mic -> `Mic`
- collections_bookmark -> `Bookmark`
- format_quote -> `Quote`
- edit_note -> `NotebookPen`
- search -> `Search`
- arrow_forward -> `ArrowRight`
- resume -> `Play` (or `StepForward`)
- recommend -> `Sparkles`
- play_arrow -> `Play`
