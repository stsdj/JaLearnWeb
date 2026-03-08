# 组件研究: 登录注册页

## 安装命令

```bash
npx shadcn@latest add tabs card form input label checkbox button badge
```

(注：如果项目已初始化且包含这些组件，则无需重复安装)

## 组件详细研究

### 1. Tabs (切换登录/注册)

**最佳实践:**

- 使用 `Tabs` 作为主容器，`TabsList` 包含两个 `TabsTrigger` ("login", "register")。
- `TabsContent` 包裹具体的表单内容。
- 结合 `Card` 使用时，可以将 `Card` 放在 `TabsContent` 内部，或者将 `Tabs` 放在 `Card` 内部。根据需求文档的层级结构，建议 **Card 包裹 Tabs** 或 **Tabs 包裹 Card**。参考 `tabs-demo`，通常是 `TabsContent` 内部放一个 `Card`，但为了视觉统一，用一个大 `Card` 包裹整个 `Tabs` 也是常见的做法。
- **选中方案**: `Tabs` 包裹 `Card`。
  - `TabsList` 放在 `CardHeader` 或 `CardContent` 上方。
  - `TabsContent` 内部包含具体的表单字段。

**参考代码 (Tabs):**

```tsx
<Tabs defaultValue="login" className="w-[400px]">
  <TabsList className="grid w-full grid-cols-2">
    <TabsTrigger value="login">登录</TabsTrigger>
    <TabsTrigger value="register">注册</TabsTrigger>
  </TabsList>
  <TabsContent value="login">
    <LoginForm />
  </TabsContent>
  <TabsContent value="register">
    <RegisterForm />
  </TabsContent>
</Tabs>
```

### 2. Form (表单验证)

**最佳实践:**

- 必须使用 `react-hook-form` + `zod`。
- 使用 `Form`, `FormControl`, `FormField`, `FormItem`, `FormLabel`, `FormMessage` 组件链。
- 这能自动处理验证错误状态、aria 属性和聚焦逻辑。

**关键代码结构:**

```tsx
const form = useForm<z.infer<typeof formSchema>>({...})

<Form {...form}>
  <form onSubmit={form.handleSubmit(onSubmit)}>
    <FormField
      control={form.control}
      name="username"
      render={({ field }) => (
        <FormItem>
          <FormLabel>用户名</FormLabel>
          <FormControl>
            <Input placeholder="请输入用户名" {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  </form>
</Form>
```

### 3. Input & Layout (图标集成)

**需求回顾:** 输入框需要左侧图标 (User, Lock)。 **实现挑战:** default `Input` 组件通常只有文本。 **解决方案:**

- 将 Icon 和 Input 包装在一个 `relative` 容器中。
- Icon 绝对定位在左侧 (`absolute left-3 top-1/2 -translate-y-1/2`)。
- Input 设置 `pl-10` (padding-left) 以避开图标。

```tsx
<div className="relative">
  <UserIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
  <Input className="pl-10" {...field} />
</div>
```

### 4. Checkbox (隐私条款)

**最佳实践:**

- 在 `FormField` 中使用。
- 布局需要 `flex-row` 和 `items-start`。

```tsx
<FormField
  control={form.control}
  name="terms"
  render={({ field }) => (
    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
      <FormControl>
        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
      </FormControl>
      <div className="space-y-1 leading-none">
        <FormLabel>我同意条款...</FormLabel>
      </div>
    </FormItem>
  )}
/>
```

### 5. Badge (装饰标签)

**用途:** 用于左侧视觉区域显示 "おっす" 等日语欢迎语。 **样式:** 可能需要自定义 `className` 来匹配设计图的圆角和背景色，或者直接使用 `bg-white/90` + `shadow` 配合原生 `div`，但使用 `Badge` 语义更好。

```tsx
<Badge
  variant="secondary"
  className="absolute top-10 left-10 text-lg py-2 px-4 shadow-lg rotate-[-6deg]"
>
  おっす
</Badge>
```

## 汇总实现计划

1.  **Schema 定义**: 使用 `zod` 定义 `LoginSchema` 和 `RegisterSchema`。
2.  **组件拆分**:
    - `AuthPage`: 主页面布局 (左右分栏)。
    - `AuthForm`: 右侧卡片，包含 Tabs。
    - `LoginForm`: 登录表单子组件。
    - `RegisterForm`: 注册表单子组件。
3.  **样式定制**:
    - 确保 `Input` 的高度、圆角 (`rounded-2xl` from prototype) 符合设计。
    - 确保 `Button` 的大小和阴影符合设计。

已准备好进入开发阶段。
