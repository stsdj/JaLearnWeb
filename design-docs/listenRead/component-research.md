## 安装命令:

```bash
npx shadcn@latest add @shadcn/aspect-ratio
# 其他组件 (Button, Card, Input, Slider, ScrollArea) 已安装
```

## 组件: AspectRatio

### 实施细节:

- 用于保持视频/播放器的 16:9 比例。
- 依赖 `@radix-ui/react-aspect-ratio`。

### 最佳示例 (aspect-ratio-demo):

```tsx
import { AspectRatio } from '@/components/ui/aspect-ratio';

// ...
<AspectRatio ratio={16 / 9} className="bg-muted rounded-lg">
  <Image src="..." fill className="object-cover" />
</AspectRatio>;
```

- **关键属性**: `ratio` (例如 16/9)。

## 组件: Slider

### 实施细节:

- 用于播放进度条和音量控制。
- 依赖 `@radix-ui/react-slider`。

### 最佳示例 (slider-demo):

```tsx
<Slider
  defaultValue={[50]}
  max={100}
  step={1}
  className={cn('w-[60%]', className)}
  onValueChange={(value) => console.log(value)}
/>
```

- **关键属性**: `value` (数组), `max`, `step`, `onValueChange` (处理拖动)。

## 组件: ScrollArea

### 实施细节:

- 用于左侧听力列表和右侧脚本区域的滚动。
- 隐藏原生滚动条，提供美观的自定义滚动条。

### 最佳示例 (scroll-area-demo):

```tsx
<ScrollArea className="h-72 w-48 rounded-md border">
  <div className="p-4">{/* 内容 */}</div>
</ScrollArea>
```

- **关键属性**: `className` (设置高度和宽度), 包含子元素即可。
