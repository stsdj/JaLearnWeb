# Grammar Polish 组件研究

## 安装命令

```bash
npx shadcn@latest add @shadcn/textarea @shadcn/skeleton @shadcn/card @shadcn/button @shadcn/badge @shadcn/scroll-area @shadcn/separator
```

(注意：Card, Button, Badge 等组件可能已存在于项目中)

## 组件详情

### 1. Textarea (文本区域)

- **用途**: 用于用户输入待润色的日语文本。
- **实现**: `registry:ui`
- **最佳示例 (Textarea Demo)**:

```tsx
import { Textarea } from '@/components/ui/textarea';

export default function TextareaDemo() {
  return <Textarea placeholder="请输入您的消息。" />;
}
```

- **关键属性**: `placeholder`, `value`, `onChange`, `className` (用于调整高度和样式).

### 2. Skeleton (骨架屏)

- **用途**: 在 AI 分析过程中显示加载状态，提升用户体验。
- **实现**: `registry:ui`
- **最佳示例 (Skeleton Card)**:

```tsx
import { Skeleton } from '@/components/ui/skeleton';

export default function SkeletonCard() {
  return (
    <div className="flex flex-col space-y-3">
      <Skeleton className="h-[125px] w-[250px] rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  );
}
```

- **关键属性**: `className` (控制宽高和圆角).

### 3. 其他复用组件 (已在 JaChat 中使用)

- **Card**: 用于包裹结果区块。
- **Button**: “开始分析”和“清空”按钮。
- **Badge**: 用于显示错误标签或状态。
- **ScrollArea**: 用于长文本结果的滚动。
- **Separator**: 分隔原句、润色和错误列表。
