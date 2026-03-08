## Installation Commands:

```bash
npx shadcn@latest add badge sidebar avatar dropdown-menu
```

## Component: Badge

### Implementation:

See `app/components/ui/badge.tsx` (already installed). Type: `registry:ui` Dependencies: `@radix-ui/react-slot`

### Best Example:

`badge-demo`

```tsx
import { Badge } from "@/components/ui/badge"

<Badge variant="secondary">Secondary</Badge>
<Badge variant="destructive" className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums">99</Badge>
```

### Key Props:

- `variant`: `default`, `secondary`, `destructive`, `outline`
- `className`: For custom colors (e.g., `bg-blue-500`)

---

## Component: Sidebar

### Implementation:

See `app/components/ui/sidebar.tsx` (already installed).

### Best Example:

`sidebar-demo` shows the structure:

- `SidebarProvider` -> `Sidebar`
- `SidebarContent` -> `SidebarGroup` -> `SidebarMenu`
- `SidebarFooter` for user profile (using `SidebarMenu` + `DropdownMenu`)

### Key Props:

- `collapsible`: `icon`, `offcanvas`
- `side`: `left`, `right`

---

## Component: Avatar

### Implementation:

Standard avatar with Image and Fallback.

### Key Props:

- `src`, `alt`

## Component: DropdownMenu

### Implementation:

Used for the user profile menu in the footer.
