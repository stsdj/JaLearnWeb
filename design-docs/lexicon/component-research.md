## 安装指令：

```bash
npx shadcn@latest add @shadcn/card @shadcn/button @shadcn/input @shadcn/scroll-area @shadcn/dropdown-menu @shadcn/avatar @shadcn/separator @shadcn/tooltip
```

## 组件研究：

### 1. Card (卡片)

- **用途**: 用于右侧详情区的空白状态容器。
- **关键属性**: `Card`, `CardContent`, `CardHeader`, `CardTitle`.
- **示例代码**:

```tsx
<Card className="w-full max-w-sm">
  <CardHeader>
    <CardTitle>标题</CardTitle>
  </CardHeader>
  <CardContent>内容...</CardContent>
</Card>
```

### 2. Button (按钮)

- **用途**: 新建词库、过滤、视图切换等操作。
- **关键属性**: `variant` ("primary", "outline", "ghost", "link"), `size`.

### 3. Input (输入框)

- **用途**: 词库搜索过滤。
- **关键属性**: `type`, `placeholder`.

### 4. ScrollArea (滚动区域)

- **用途**: 侧边词库列表的长列表滚动。
- **示例代码**:

```tsx
<ScrollArea className="h-full w-full p-4">
  {items.map((item) => (
    <Item key={item.id} />
  ))}
</ScrollArea>
```

### 5. DropdownMenu (下拉菜单)

- **用途**: 筛选和分类选择。
- **关键组件**: `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`.

### 6. Avatar (头像)

- **用途**: 展示词库封面或分类图标。

### 7. Tooltip (悬停提示)

- **用途**: 为操作按钮提供文字说明。

## 样式与图标：

- **图标库**: 使用 `lucide-react`。
- **左侧列表图标**: 使用 `FileText` 或 `Folder` 图标。
- **右侧提示图标**: 使用 `LayoutTemplate` 或 `Sparkles` 等具有高级感的图标，以符合项目风格。
