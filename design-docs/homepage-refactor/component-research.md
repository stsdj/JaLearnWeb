# Component Research for Homepage Refactor

## Installation Commands

**注意**：这些组件之前可能已经安装过。如果没有，请运行以下命令：

```bash
npx shadcn@latest add card input button badge
```

## Component Usage & Implementation Planning

我们已经从现有的 `home.tsx` 和 `app.css` 中提取了大部分样式。重构的主要目标是将这些样式和 JSX 移动到独立的组件文件中，保持功能不变。

### 1. 搜索模块 (HomeSearch)

**目标组件**: `app/features/home/components/home-search.tsx`

**复用样式/逻辑**:

- CSS 类: `.home-search-container`, `.home-search-input`
- 图标: `Search` (lucide-react)
- 组件: `Input`, `Button`

**代码结构**:

```tsx
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight, Search } from 'lucide-react';

export function HomeSearch() {
  return (
    <div className="home-search-container group">
      <div className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
        <Search className="size-6" />
      </div>
      <Input
        // 注意：保留 h-12 pl-16 覆盖样式
        className="home-search-input h-12 pl-16"
        placeholder="搜索日语词汇、语法或例句..."
      />
      <div className="absolute right-2 top-1/2 -translate-y-1/2">
        <Button size="icon" className="size-10 rounded-full shadow-md">
          <ArrowRight className="size-5" />
        </Button>
      </div>
    </div>
  );
}
```

### 2. 统计模块 (HomeStats)

**目标组件**: `app/features/home/components/home-stats.tsx`

**复用样式/逻辑**:

- CSS 类: `.home-stat-card`, `.home-stat-icon-wrapper` 等 (已从 CSS 文件中了解到)
- 子组件: `StatsCard` (目前在 home.tsx 底部)

**代码结构**:

```tsx
import { Card } from '@/components/ui/card';
import { Bookmark, Mic, NotebookPen, Quote } from 'lucide-react';

// StatsCard 子组件逻辑...

export function HomeStats() {
  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
      {/* StatsCard 列表 */}
    </section>
  );
}
```

### 3. 推荐模块 (HomeRecommendations)

**目标组件**: `app/features/home/components/home-recommendations.tsx`

**复用样式/逻辑**:

- CSS 类: `.home-recommend-card`，及我们在 Step 401 修复的 `group` 逻辑。
- 卡片类型: 词汇 (Background Gradient), 媒体 (Image Placeholder), 阅读 (Text Summary).

**代码结构**:

```tsx
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Play, Sparkles } from 'lucide-react';

export function HomeRecommendations() {
  return (
    <section className="flex flex-col gap-4">
      {/* Header with Sparkles */}
      <div className="flex items-center justify-center gap-2 mb-2">...</div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Vocabulary Card */}
        {/* Media Card */}
        {/* Reading Card */}
      </div>
    </section>
  );
}
```
