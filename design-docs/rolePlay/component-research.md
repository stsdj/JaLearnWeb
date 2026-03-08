## Installation Commands:

```bash
npx shadcn@latest add button card input avatar scroll-area
```

(Note: Components already installed)

## Component: ScrollArea

**Implementation:**

- Wraps content in a scrollable container.
- Uses Radix UI Scroll Area.
- Crucial for chat history. **Best Example:** `scroll-area-demo`
- Shows basic usage with vertical scrolling.
- **Key Note for Chat**: Need to ensure the container has a defined height or flex constraint for the scroll area to work properly. In a flex layout, the parent needs `overflow: hidden` and the ScrollArea needs `h-full`.

## Component: Card

**Implementation:**

- `Card`, `CardHeader`, `CardContent`, `CardFooter`. **Best Example:** `card-with-form`
- Shows structure.
- **Usage in RolePlay**: Use `Card` for message bubbles. We might strip `CardHeader`/`Footer` and just use `Card` container with custom padding for the bubble look.

## Component: Input

**Implementation:**

- Standard input. **Best Example:** `input-with-button`
- Shows Input next to Button.
- **Usage**: Perfect for the chat input bar at the bottom.

## Component: Button

**Implementation:**

- Standard button. **Usage**: Send button, Scene switch button.

## Component: Avatar

**Implementation:**

- `Avatar`, `AvatarImage`, `AvatarFallback`. **Usage**: User and AI icons.
