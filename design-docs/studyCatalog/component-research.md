# 组件研究报告 (Component Research)

## 安装命令 (Installation Command)

虽然项目已包含这些组件，但在新环境中可使用以下命令安装：

```bash
npx shadcn@latest add scroll-area button card badge separator
```

## 组件详情 (Component Details)

### 1. ScrollArea (滚动区域)

- **文件**: `app/components/ui/scroll-area.tsx`
- **用途**: 用于左侧目录列表和右侧内容列表的滚动容器。
- **关键 Props**: `className` (控制高度和样式)。
- **依赖**: `@radix-ui/react-scroll-area`.

### 2. Button (按钮)

- **文件**: `app/components/ui/button.tsx`
- **用途**: 左侧目录项（Ghost 变体），右侧操作按钮。
- **关键 Props**: `variant` ("ghost", "outline", "default"), `size`.
- **示例**:
  ```tsx
  <Button variant="ghost" className="w-full justify-start">
    N5 Level
  </Button>
  ```

### 3. Card (卡片)

- **文件**: `app/components/ui/card.tsx`
- **用途**: 展示右侧具体的学习内容条目。
- **关键组件**: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`.
- **示例**:
  ```tsx
  <Card>
    <CardHeader>
      <CardTitle>大家的日本语</CardTitle>
    </CardHeader>
  </Card>
  ```

### 4. Badge (徽章/标签)

- **文件**: `app/components/ui/badge.tsx`
- **用途**: 显示 JLPT 等级标签或状态。
- **关键 Props**: `variant`.

### 5. Separator (分隔线)

- **文件**: `app/components/ui/separator.tsx`
- **用途**: 分隔列表项或内容区块。

## 结论

所有必要组件均已就绪，无需额外安装。可以直接引用 `@/components/ui/...` 进行开发。
