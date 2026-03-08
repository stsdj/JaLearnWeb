# Tiptap 集成指南 (React + TypeScript)

## 1. 安装依赖

根据项目需求（React 19, TypeScript），请运行以下命令安装核心包及所需扩展：

```bash
# 核心引擎与基础套件
npm install @tiptap/react @tiptap/pm @tiptap/starter-kit

# 额外扩展 (占位符, 链接, 文本颜色, 高亮, 下划线)
# 下划线需要单独安装 extension-underline，StarterKit 不包含
npm install @tiptap/extension-placeholder @tiptap/extension-link @tiptap/extension-text-style @tiptap/extension-color @tiptap/extension-highlight @tiptap/extension-underline
```

## 2. 初始化编辑器 (useEditor)

在组件中使用 `useEditor` Hook 初始化编辑器实例。

```tsx
import { Color } from '@tiptap/extension-color';
import Highlight from '@tiptap/extension-highlight';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import TextStyle from '@tiptap/extension-text-style';
import Underline from '@tiptap/extension-underline';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

const editor = useEditor({
  extensions: [
    StarterKit,
    Underline,
    Placeholder.configure({
      placeholder: '开始记录你的日语学习笔记...',
    }),
    Link.configure({
      openOnClick: false,
    }),
    TextStyle,
    Color,
    Highlight.configure({ multipart: true }),
  ],
  content: '<p>初始内容...</p>', // 可以绑定 state
  editorProps: {
    attributes: {
      class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none', // Tailwind Typography 样式
    },
  },
  onUpdate: ({ editor }) => {
    // 更新内容
    const html = editor.getHTML();
    // setContent(html);
  },
});
```

## 3. 工具栏绑定 (Toolbar)

Tiptap 是 Headless 的，我们需要将现有的 UI 按钮绑定到编辑器的 Command 上。

### 常用命令映射表

| 功能 | 图标 | 检查激活状态 (`isActive`) | 触发命令 (`chain().focus()...run()`) |
| :-- | :-- | :-- | :-- |
| **加粗** | `Bold` | `'bold'` | `.toggleBold()` |
| **斜体** | `Italic` | `'italic'` | `.toggleItalic()` |
| **下划线** | `Underline` | `'underline'` | `.toggleUnderline()` |
| **删除线** | `Strikethrough` | `'strike'` | `.toggleStrike()` |
| **高亮** | `Highlighter` | `'highlight'` | `.toggleHighlight()` |
| **左对齐** | `AlignLeft` | `{ textAlign: 'left' }` | `.setTextAlign('left')` |
| **有序列表** | `ListOrdered` | `'orderedList'` | `.toggleOrderedList()` |
| **无序列表** | `List` | `'bulletList'` | `.toggleBulletList()` |

### 代码示例

```tsx
// 工具栏按钮组件封装
const ToolbarButton = ({ onClick, isActive, icon: Icon, label }) => (
  <Button
    variant="ghost"
    size="sm"
    onClick={onClick}
    className={cn(isActive && "bg-muted text-primary")}
  >
    <Icon className="h-4 w-4" />
  </Button>
)

// 在组件中使用
<div className="toolbar">
  <ToolbarButton
    icon={Bold}
    label="加粗"
    onClick={() => editor.chain().focus().toggleBold().run()}
    isActive={editor.isActive('bold')}
  />
  {/* 其他按钮类似... */}
</div>
```

## 4. 渲染编辑器

使用 `<EditorContent />` 组件替换原有的 `<textarea />`。

```tsx
<EditorContent editor={editor} className="min-h-[500px]" />
```

## 5. 注意事项

1.  **样式隔离**：Tiptap 默认没有样式。建议为 `editorProps.attributes.class` 添加 Tailwind 样式或引入 `@tailwindcss/typography` 插件来获得好看的默认排版。
2.  **销毁**：React 18/19 下 `useEditor` 会自动处理销毁，无需手动 `editor.destroy()`。
3.  **空值检查**：在渲染工具栏之前，务必检查 `editor` 是否为 `null` (`if (!editor) return null;`)，否则会导致报错。
