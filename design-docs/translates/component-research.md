# Component Research: Translate Page

## Installation Commands:

```bash
npx shadcn@latest add @shadcn/textarea @shadcn/tabs @shadcn/card @shadcn/button @shadcn/scroll-area @shadcn/tooltip @shadcn/separator @shadcn/avatar
```

## Component Details

### Textarea

- **Implementation**: `registry:ui`
- **Key Props**: `placeholder`, `disabled`, `rows`
- **Example Usage**:
  ```tsx
  <Textarea placeholder="在此输入日语文本..." className="min-h-[160px] resize-none" />
  ```

### Tabs

- **Implementation**: `registry:ui`
- **Dependencies**: `@radix-ui/react-tabs`
- **Structure**: `Tabs` -> `TabsList` -> `TabsTrigger` -> `TabsContent`
- **Example Usage**:
  ```tsx
  <Tabs defaultValue="text">
    <TabsList>
      <TabsTrigger value="text">文本</TabsTrigger>
      <TabsTrigger value="image">图片</TabsTrigger>
    </TabsList>
    <TabsContent value="text">...</TabsContent>
  </Tabs>
  ```

### Card

- **Implementation**: `registry:ui`
- **Structure**: `Card` -> `CardHeader`, `CardContent`, `CardFooter`
- **Usage**: Used for main input/output areas and history items.

### ScrollArea

- **Implementation**: `registry:ui`
- **Dependencies**: `@radix-ui/react-scroll-area`
- **Usage**: For the history sidebar list to allow scrolling without affecting the main page layout.

### Tooltip

- **Implementation**: `registry:ui`
- **Dependencies**: `@radix-ui/react-tooltip`
- **Usage**: For icon-only buttons like "Copy", "Paste", "Clear" to provide accessibility and user feedback.

## Next Steps

1.  Run installation command.
2.  Create `TranslateInput` component (combining Card, Tabs, Textarea).
3.  Create `TranslateResult` component (combining Card, Buttons).
4.  Create `TranslateHistory` component (using ScrollArea).
5.  Assemble in `translate.tsx`.
