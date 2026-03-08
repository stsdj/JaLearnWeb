## 安装命令：

```bash
npx shadcn@latest add card avatar button input badge scroll-area separator
```

_注意：这些组件似乎已经存在于 `app/components/ui` 中。_

### 组件：Card (卡片)

**用途**：用于展示机器人的富文本消息内容，包含标题、内容和操作区。 **最佳示例**：

```tsx
<Card className="w-full max-w-sm">
  <CardHeader>
    <CardTitle>登录</CardTitle>
    <CardDescription>请输入邮箱</CardDescription>
  </CardHeader>
  <CardContent>表单内容...</CardContent>
  <CardFooter>
    <Button>登录</Button>
  </CardFooter>
</Card>
```

**关键属性**：

- `CardHeader`, `CardContent`, `CardFooter`: 布局区块。
- `className`: 用于自定义样式（如背景色、边框）。

### 组件：Avatar (头像)

**用途**：展示用户和机器人的头像。 **最佳示例**：

```tsx
<Avatar>
  <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>
```

**关键属性**：

- `src`: 图片地址。
- `AvatarFallback`: 图片加载失败时的占位符。

### 组件：Button (按钮)

**用途**：发送按钮、卡片底部的操作按钮（复制）、快捷回复芯片。 **最佳示例**：

```tsx
<Button variant="outline" size="icon">
  <ArrowUpIcon />
</Button>
<Button variant="default">发送</Button>
```

**关键属性**：

- `variant`: `default` (实心), `outline` (边框), `ghost` (透明), `secondary` (次级)。
- `size`: `default`, `sm`, `lg`, `icon` (图标按钮)。

### 组件：Input (输入框)

**用途**：聊天输入区域。 **最佳示例**：

```tsx
<Input type="text" placeholder="输入日语问题..." />
```

**关键属性**：

- `placeholder`: 提示文本。
- `value`, `onChange`: 控制输入状态。

### 组件：Badge (徽章)

**用途**：展示“词汇辨析”、“中级”等标签。 **最佳示例**：

```tsx
<Badge variant="secondary">词汇辨析</Badge>
<Badge variant="outline">中级</Badge>
```

**关键属性**：

- `variant`: `default`, `secondary`, `outline`, `destructive`.

### 组件：ScrollArea (滚动区域)

**用途**：包裹消息列表，提供美观的滚动条。 **最佳示例**：

```tsx
<ScrollArea className="h-[calc(100vh-200px)] w-full rounded-md border p-4">
  {messages.map(msg => ...)}
</ScrollArea>
```

**关键属性**：

- `className`: 设置高度和宽度。

### 组件：Separator (分割线)

**用途**：视觉分隔。 **最佳示例**：

```tsx
<Separator className="my-4" />
<Separator orientation="vertical" />
```

**关键属性**：

- `orientation`: `horizontal` (默认) 或 `vertical`.
