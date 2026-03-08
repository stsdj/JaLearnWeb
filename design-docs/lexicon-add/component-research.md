## Installation Commands:

由于项目中缺少 `dialog` 组件，请手动执行以下命令进行安装：

```bash
npx shadcn@latest add dialog
```

## Component Research:

### Component: Dialog

**Implementation:** 基于 `@radix-ui/react-dialog` 构建，包含以下子组件：

- `Dialog`: 根容器
- `DialogTrigger`: 触发器
- `DialogContent`: 弹窗内容区（负责玻璃拟态和布局）
- `DialogHeader/Footer`: 头部和底部
- `DialogTitle/Description`: 标题和描述

**Key Props:**

- `open`: 控制弹窗显隐
- `onOpenChange`: 切换状态的回调

### Component: Input & Form

**Usage:**

- `Input`: 用于处理 `categoryName` 和 `categoryType`。
- `Form`: 结合 `react-hook-form` 和 `zod` 进行表单验证。

## Implementation Reference:

我们将采用以下结构实现 `LexiconAdd`:

```tsx
<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent className="sm:max-w-[425px]">
    <DialogHeader>
      <DialogTitle>新建词库</DialogTitle>
    </DialogHeader>
    <div className="grid gap-4 py-4">
      <div className="grid gap-2">
        <Label htmlFor="name">名字</Label>
        <Input id="name" placeholder="请输入内容 (必填)" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="type">类型</Label>
        <Input id="type" placeholder="请输入类型 (如: note, test)" />
      </div>
    </div>
    <DialogFooter>
      <Button variant="outline" onClick={() => setOpen(false)}>
        取消
      </Button>
      <Button type="submit" className="bg-red-500 hover:bg-red-600">
        确定
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```
