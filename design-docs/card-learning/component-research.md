# Component Research for Card Learning Page

## Installation Commands

**注意**：请在项目根目录手动执行一次以下命令，以确保安装所有所需组件：

```bash
npx shadcn@latest add scroll-area accordion tabs badge card button input separator
```

## Component Usage & Implementation Planning

### 1. 布局结构 (Layout)

页面采用全屏高度布局，左右分栏：

- 左侧 `w-80` (320px) 固定宽度侧边栏。
- 右侧 `flex-1` 自适应详情区。

```tsx
<div className="flex h-screen w-full overflow-hidden bg-background">
  <aside className="w-80 border-r border-border bg-card/30 flex flex-col">
    {/* Search List */}
  </aside>
  <main className="flex-1 overflow-hidden flex flex-col relative w-full lg:w-[420px]">
    {/* Detail View */}
  </main>
</div>
```

### 2. 左侧搜索列表 (Sidebar)

**组件**: `Input`, `Tabs`, `ScrollArea`, `Card`

**Tabs 实现**: 用于切换搜索范围（综合、文法、例句、翻译）。

```tsx
<Tabs defaultValue="all" className="w-full">
  <div className="px-4 py-2 border-b border-border/50">
    <TabsList className="w-full bg-transparent p-0 justify-start gap-6 h-auto">
        <TabsTrigger value="all" className="p-0 pb-2 h-auto data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">综合</TabsTrigger>
        <TabsTrigger value="grammar" ...>文法</TabsTrigger>
        {/* ... */}
    </TabsList>
  </div>
  {/* 内容区域直接包裹 ScrollArea */}
</Tabs>
```

**列表项 (Card)**:

```tsx
<Card className="flex items-center gap-3 p-3 hover:bg-accent/50 cursor-pointer border-transparent shadow-none hover:shadow-sm transition-all group">
  <div className="size-10 rounded-lg bg-background border flex items-center justify-center text-muted-foreground font-bold text-xs group-hover:bg-background group-hover:border-border">
    W
  </div>
  <div className="flex flex-col gap-0.5">
    <div className="flex items-baseline gap-2">
      <span className="font-bold text-foreground">猫</span>
      <span className="text-xs text-muted-foreground">| neko ①</span>
    </div>
    <p className="text-xs text-muted-foreground line-clamp-1">[名] 猫; 家猫</p>
  </div>
</Card>
```

### 3. 右侧详情视图 (Detail View)

**组件**: `ScrollArea`, `Badge`, `Button`, `Accordion`, `Separator`

**头部区域**: 包含巨大的日语标题、读音、Tags 和功能按钮。

```tsx
<div className="p-8 pb-6 border-b border-border/50">
  <div className="flex items-start justify-between">
    <div>
      <h1 className="text-5xl font-bold font-jp">猫</h1>
      <div className="flex items-center gap-3 mt-4">
        <span className="text-xl text-primary font-medium tracking-wide">neko</span>
        <Badge variant="outline" className="...">
          ①
        </Badge>
        <Button size="icon" variant="ghost" className="rounded-full size-8">
          <Volume2 className="size-5" />
        </Button>
      </div>
    </div>
    {/* ❌ 已移除图片区域 */}
  </div>

  <div className="flex gap-2 mt-6">
    <Badge variant="secondary" className="bg-orange-50 text-orange-600 ...">
      名词
    </Badge>
    <Badge variant="secondary" className="bg-blue-50 text-blue-600 ...">
      N5
    </Badge>
  </div>
</div>
```

**简明释义**:

```tsx
<div className="px-8 py-6">
  <div className="bg-muted/30 p-4 rounded-xl text-lg font-medium">猫；家猫；（猫科）猫属动物。</div>
</div>
```

**详细释义与例句 (Accordion)**:

```tsx
<Accordion type="single" collapsible className="w-full px-8 pb-12">
  <AccordionItem
    value="item-1"
    className="border rounded-xl bg-card shadow-sm px-4 data-[state=open]:pb-4"
  >
    <AccordionTrigger className="hover:no-underline py-4">
      <div className="flex flex-col items-start gap-1 text-left">
        <div className="flex items-center gap-2">
          <Badge className="h-5 w-5 p-0 flex items-center justify-center text-[10px]">中</Badge>
          <span className="text-base font-bold">猫</span>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="h-5 w-5 p-0 ...">
            日
          </Badge>
          <span className="text-sm text-muted-foreground font-jp">ねこ</span>
        </div>
      </div>
    </AccordionTrigger>
    <AccordionContent className="pt-2 flex flex-col gap-4">
      {/* 例句列表 */}
      <div className="flex gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
        {/* ... */}
      </div>
    </AccordionContent>
  </AccordionItem>
</Accordion>
```
