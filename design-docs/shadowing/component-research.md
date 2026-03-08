## Installation Commands:

```bash
npx shadcn@latest add @shadcn/card @shadcn/button @shadcn/input @shadcn/slider @shadcn/progress @shadcn/badge @shadcn/scroll-area @shadcn/separator @shadcn/sonner
```

## Component: Card

**Usage Example:**

```tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

<Card> ... </Card>;
```

## Component: Button

**Usage Example:**

```tsx
import { Button } from '@/components/ui/button';

<Button> ... </Button>;
```

## Component: Input

**Usage Example:**

```tsx
import { Input } from '@/components/ui/input';

<Input />;
```

## Component: ScrollArea

**Usage Example:**

```tsx
import { ScrollArea } from '@/components/ui/scroll-area';

<ScrollArea> ... </ScrollArea>;
```

## Component: Progress

**Usage Example:**

```tsx
import { Progress } from '@/components/ui/progress';

<Progress value={33} />;
```

## Component: Badge

**Usage Example:**

```tsx
import { Badge } from '@/components/ui/badge';

<Badge> ... </Badge>;
```

## Component: Slider

**Usage Example:**

```tsx
import { Slider } from '@/components/ui/slider';

<Slider />;
```

## Component: Separator

**Usage Example:**

```tsx
import { Separator } from '@/components/ui/separator';

<Separator />;
```

## Component: Sonner

**Usage Example:**

```tsx
import { toast } from 'sonner';

toast('Message');
```

## Custom CSS Requirements (for `app/styles/modules/shadow.css`)

Based on prototype analysis, the following CSS is required for the Shadowing feature.

```css
@layer components {
  /* Scrollbar Customization */
  .shadow-scroll::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  .shadow-scroll::-webkit-scrollbar-track {
    background: transparent;
  }
  .shadow-scroll::-webkit-scrollbar-thumb {
    background: var(--color-border);
    border-radius: 4px;
  }
  .shadow-scroll::-webkit-scrollbar-thumb:hover {
    background: var(--color-muted-foreground);
    opacity: 0.3;
  }

  /* Ruby Text Styling (Furigana) */
  .karaoke-text ruby {
    ruby-position: over;
  }

  .karaoke-text rt {
    font-size: 0.5em;
    color: var(--color-secondary);
    font-weight: 600;
    user-select: none; /* Prevent selecting furigana when copying text */
  }

  /* Animation Utilities */
  .animate-in-up {
    animation: animate-in-up 0.5s ease-out forwards;
  }

  @keyframes animate-in-up {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
}
```
