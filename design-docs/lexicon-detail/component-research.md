## Installation Commands:

```bash
npx shadcn@latest add button dropdown-menu scroll-area avatar separator badge
```

## Component Research & Examples

### 1. DropdownMenu (Filter Implementation)

**Usage Pattern**:

```tsx
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Filter</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuItem onClick={() => setFilter('word')}>单词</DropdownMenuItem>
    <DropdownMenuItem onClick={() => setFilter('sentence')}>例句</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

**Key Props**:

- `align="end"`: For right-aligned dropdowns.
- `asChild`: To use custom trigger (Button).

### 2. ScrollArea (List Container)

**Usage Pattern**:

```tsx
<ScrollArea className="h-full">
  <div className="p-4">{/* List Items */}</div>
</ScrollArea>
```

**Notes**:

- Essential for the scrollable list of lexicon items.
- Ensure parent has defined height/flex so ScrollArea can take available space.

### 3. Avatar (User Info)

**Usage Pattern**:

```tsx
<Avatar>
  <AvatarImage src="..." />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>
```

### 4. Badge (Type Indicator)

**Usage Pattern**:

```tsx
<Badge variant="outline">单词</Badge>
```

## Implementation Notes

- **Layout**: Use Flexbox for the `lexicon-detail-container`.
- **State**: Need local state for `filterType`.
- **Icons**: Use `lucide-react` (ChevronLeft, Edit, Filter, Folder, etc.).
