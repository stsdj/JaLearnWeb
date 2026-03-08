## 安装命令:

```bash
# 请手动运行以下命令
npx shadcn@latest add sidebar avatar dropdown-menu separator tooltip sheet breadcrumb button
```

## 组件研究详细记录:

### 1. 核心架构: Sidebar

**文件路径**: `components/ui/sidebar.tsx` **依赖**: `@radix-ui/react-slot`, `class-variance-authority`, `lucide-react` **Context**: `SidebarProvider` (必需)

**组件分析**:

- **SidebarProvider**: 提供 `open` / `setOpen` / `isMobile` / `state` 状态。通常包裹在最外层的 Layout 组件中。
  - Props: `defaultOpen?`, `open?`, `onOpenChange?`
- **Sidebar**: 侧边栏主容器。
  - Props: `side` ("left" | "right"), `variant` ("sidebar" | "floating" | "inset"), `collapsible` ("offcanvas" | "icon" | "none")
  - `collapsible="icon"` 是实现收缩侧边栏的关键。
- **SidebarContent**: 可滚动的主要内容区域。
- **SidebarFooter**: 固定在底部的区域，适合放置用户菜单。
- **SidebarRail**: 可选的边缘点击区域，用于扩充 resize 的点击范围（虽然 shadcn 默认不强调 resize，但 rail 是可用的）。
- **SidebarTrigger**: 一个封装好的 Button，用于切换侧边栏状态，通常放在 Header 中。
- **SidebarInset**: 当使用 `variant="inset"` 或者需要主内容区域能够响应侧边栏推挤时使用。

### 2. 用户菜单:  Profile w/ Dropdown

**组合模式**: 在 `SidebarFooter` 中使用 `SidebarMenu` -> `SidebarMenuItem` -> `DropdownMenu`。

**关键代码参考 (适配本项目)**:

```tsx
<SidebarFooter>
  <SidebarMenu>
    <SidebarMenuItem>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <SidebarMenuButton
            size="lg"
            className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
          >
            <Avatar className="h-8 w-8 rounded-lg">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="rounded-lg">CN</AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-semibold">{user.name}</span>
              <span className="truncate text-xs">{user.email}</span>
            </div>
            <ChevronsUpDown className="ml-auto size-4" />
          </SidebarMenuButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
          side="bottom"
          align="end"
          sideOffset={4}
        >
          <DropdownMenuLabel className="p-0 font-normal">
            <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="rounded-lg">CN</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">{user.name}</span>
                <span className="truncate text-xs">{user.email}</span>
              </div>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <LogOut />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  </SidebarMenu>
</SidebarFooter>
```

### 3. Logo 集成说明

在 `SidebarHeader` 中集成 Logo，建议使用 `SidebarMenuButton` 以保持样式统一。

```tsx
<SidebarHeader>
  <SidebarMenu>
    <SidebarMenuItem>
      <SidebarMenuButton size="lg" asChild>
        <a href="/">
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <img src="/Logo.png" alt="JaLearn" className="size-6" />
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold">JaLearn</span>
            <span className="truncate text-xs">Japanese Learning</span>
          </div>
        </a>
      </SidebarMenuButton>
    </SidebarMenuItem>
  </SidebarMenu>
</SidebarHeader>
```

### 4. 移动端适配 (Responsiveness)

- `Sidebar` 组件内部已经通过 `useIsMobile()` hook 处理了大部分响应式逻辑。
- 在移动端，`Sidebar` 会自动渲染为 `Sheet` (抽屉)。
- 关键点：不需要手动写 `Sheet` 组件代码（如 `<Sheet><SheetContent>...</SheetContent></Sheet>`），`Sidebar` 组件内部已经封装了 `Sheet` 的逻辑。
- 我们只需要正确配置 `Sidebar` 的 props，并在 Header 中放置 `SidebarTrigger` 即可。

### 5. 路由集成 (React Router v7)

- 使用 `NavLink` 或 `Link` 替换默认的 `<a>` 标签。
- 结合 `sidebar-group` 中的 `isActive` 属性，可以实现当前路由高亮。

```tsx
<SidebarMenuButton asChild isActive={location.pathname === item.url}>
  <NavLink to={item.url}>
    <item.icon />
    <span>{item.title}</span>
  </NavLink>
</SidebarMenuButton>
```

### 6. 主题定制 (CSS Variables)

`sidebar` 依赖了一系列 CSS 变量（如 `--sidebar-background`, `--sidebar-foreground` 等）。需要确认 `app/app.css` 中是否包含了这些变量。如果没有，需要从 registry 示例中复制。(通常 `shadcn add sidebar` 会自动添加到 css 文件中，但需要检查)。必须确保 `layer base` 中有以下定义：

```css
@layer base {
  :root {
    --sidebar-background: 0 0% 98%;
    --sidebar-foreground: 240 5.3% 26.1%;
    --sidebar-primary: 240 5.9% 10%;
    --sidebar-primary-foreground: 0 0% 98%;
    --sidebar-accent: 240 4.8% 95.9%;
    --sidebar-accent-foreground: 240 5.9% 10%;
    --sidebar-border: 220 13% 91%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }
  .dark {
    --sidebar-background: 240 5.9% 10%;
    --sidebar-foreground: 240 4.8% 95.9%;
    --sidebar-primary: 224.3 76.3% 48%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 240 3.7% 15.9%;
    --sidebar-accent-foreground: 240 4.8% 95.9%;
    --sidebar-border: 240 3.7% 15.9%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }
}
```
