import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
    ChevronDown,
    Bold,
    Italic,
    Underline,
    Strikethrough,
    AlignLeft,
    List,
    ListOrdered,
    AlignCenter,
    AlignRight,
    Undo,
    Redo,
    Save,
    ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNoteStore } from "@/store/noteStore";
import { useCardStore } from "~/store/cardStore";
// import { useCategoryStore } from "@/store/categoryStore";
import { useShallow } from "zustand/shallow";
import { cn } from "@/lib/utils";
import { useTagSelect } from "@/hooks/use-tag-select";
import { useCategoryStore } from "~/store/categoryStore";
// Tiptap Imports
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Link from '@tiptap/extension-link';
import UnderlineExtension from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';

// 工具栏按钮组件
const ToolbarButton = ({ icon: Icon, label, isActive = false, onClick, disabled = false }: any) => (

    <TooltipProvider>
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                        "h-8 w-8 p-0 hover:bg-black/5 transition-colors rounded-md",
                        isActive && "bg-black/10 text-primary"
                    )}
                    onClick={onClick}
                    disabled={disabled}
                >
                    <Icon className="h-4 w-4" />
                </Button>
            </TooltipTrigger>
            <TooltipContent>
                <p>{label}</p>
            </TooltipContent>
        </Tooltip>
    </TooltipProvider>
);

export function NoteAddOrDetail() {
    // 从 cardStore 获取方法
    const { getCardDetail, cardDetail } = useCardStore(useShallow((state) => ({
        getCardDetail: state.getCardDetail,
        cardDetail: state.cardDetail
    })));

    // 从 noteStore 获取所有需要的状态和方法
    const {
        getNoteList,
        noteDetail,
        isNoteAddOpen,
        setIsNoteAddOpen,
        addNote,
        editNote,
    } = useNoteStore(useShallow((state) => ({
        getNoteList: state.getNoteList,
        noteDetail: state.noteDetail,
        isNoteAddOpen: state.isNoteAddOpen,
        setIsNoteAddOpen: state.setIsNoteAddOpen,
        addNote: state.addNote,
        editNote: state.editNote,
        deleteNote: state.deleteNote
    })));

    // 当笔记详情中有 cardId 时，加载对应的卡片详情
    useEffect(() => {
        if (isNoteAddOpen && noteDetail.cardId) {
            getCardDetail({ id: noteDetail.cardId });
        }
    }, [isNoteAddOpen, noteDetail.cardId, getCardDetail]);

    const [title, setTitle] = useState("");
    const { categoryType } = useCategoryStore(useShallow((state) => ({
        categoryType: state.categoryType
    })));
    const navigate = useNavigate();

    // Tiptap Editor 初始化
    const editor = useEditor({
        extensions: [
            StarterKit,
            UnderlineExtension,
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Link.configure({
                openOnClick: false,
            }),
            Placeholder.configure({
                placeholder: '开始记录你的日语学习笔记...',
            }),
        ],
        content: '',
        editorProps: {
            attributes: {
                class: "prose prose-lg max-w-none focus:outline-none min-h-[500px] text-black/80 font-['Zen_Kurenaido'] leading-loose",
            },
        },
    });
    const { selected, handleSelect, reset } = useTagSelect<number>();

    // 监听 noteDetail 变化，同步到编辑器
    useEffect(() => {
        if (editor) {
            // 如果有 ID，说明是编辑模式
            if (noteDetail.id) {
                // eslint-disable-next-line
                setTitle(noteDetail.title || "");
                // 只有当内容不一致时才设置，避免光标跳动（虽然这里是切换笔记，通常全量替换）
                const currentContent = editor.getHTML();
                if (currentContent !== (noteDetail.content || "")) {
                    editor.commands.setContent(noteDetail.content || "");
                }
            } else {
                // 新增模式，清空
                // eslint-disable-next-line
                setTitle("");
                editor.commands.setContent("");
            }
        }
    }, [noteDetail.id, editor, noteDetail.title, noteDetail.content]);
    // 在 useTagSelect 定义后添加
    useEffect(() => {
        if (noteDetail.categoryId !== undefined) {
            handleSelect(noteDetail.categoryId);
        }
    }, [noteDetail.categoryId, handleSelect]);
    // 保存处理
    const handleSave = async () => {
        if (!editor) return;
        const html = editor.getHTML();

        try {
            if (noteDetail.id) {
                // 编辑
                await editNote({
                    id: noteDetail.id,
                    title,
                    content: html,
                    categoryId: selected,
                    cardId: noteDetail.cardId
                });
                getNoteList({ categoryId: null });
            } else {
                // 新增
                await addNote({
                    title,
                    content: html,
                    categoryId: selected,
                });
                getNoteList({ categoryId: null });
            }
            setIsNoteAddOpen(false);

        } catch (error) {
            console.error("保存失败", error);
            // 这里可以使用 toast 提示用户
        }
    };

    // 删除处理
    // const handleDelete = async () => {
    //     if (noteDetail.id) {
    //         if (confirm("确定要删除这条笔记吗？")) {
    //             try {
    //                 await deleteNote({ id: noteDetail.id });
    //                 setIsNoteAddOpen(false);
    //             } catch (error) {
    //                 console.error("删除失败", error);
    //             }
    //         }
    //     } else {
    //         // 如果是新增模式，直接关闭即可
    //         setIsNoteAddOpen(false);
    //     }
    // };

    // 防止 editor 未初始化导致报错
    if (!editor) {
        return null;
    }

    return (
        <div className="flex flex-col h-full bg-[#FFF9C4] relative transition-colors duration-300 font-['Zen_Kurenaido']">
            {/* 顶部工具栏 */}
            <header className="h-12 flex items-center px-6 bg-white/20 backdrop-blur-sm gap-1 z-10 sticky top-0 border-b border-black/5">
                {/* 字体大小选择 - 暂时保留样式，后续可对接 Heading */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 gap-1 font-normal text-muted-foreground hover:bg-black/5 px-2">
                            <div className="flex items-center gap-1">
                                <span>{selected ? categoryType.find(c => c.id === selected)?.categoryType : "选择标签"}</span>
                            </div>
                            <ChevronDown className="w-3 h-3" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-48">
                        {categoryType.map((item) => (
                            <DropdownMenuItem
                                key={item.id}
                                onClick={() => handleSelect(item.id)}
                                className={cn(selected === item.id && "bg-accent")}
                            >
                                {item.categoryType}
                            </DropdownMenuItem>
                        ))}
                        <Separator className="my-1" />
                        <DropdownMenuItem onClick={() => reset()} className="text-red-500">
                            清除标签
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                <Separator orientation="vertical" className="h-4 bg-black/10 mx-2" />

                {/* 文字样式组 */}
                <div className="flex items-center gap-0.5">
                    <ToolbarButton
                        icon={Bold}
                        label="加粗"
                        onClick={() => editor.chain().focus().toggleBold().run()}
                        isActive={editor.isActive('bold')}
                    />
                    <ToolbarButton
                        icon={Italic}
                        label="斜体"
                        onClick={() => editor.chain().focus().toggleItalic().run()}
                        isActive={editor.isActive('italic')}
                    />
                    <ToolbarButton
                        icon={Underline}
                        label="下划线"
                        onClick={() => editor.chain().focus().toggleUnderline().run()}
                        isActive={editor.isActive('underline')}
                    />
                    <ToolbarButton
                        icon={Strikethrough}
                        label="删除线"
                        onClick={() => editor.chain().focus().toggleStrike().run()}
                        isActive={editor.isActive('strike')}
                    />
                </div>

                <Separator orientation="vertical" className="h-4 bg-black/10 mx-2" />

                {/* 对齐方式 */}
                <div className="flex items-center gap-0.5">
                    <ToolbarButton
                        icon={AlignLeft}
                        label="左对齐"
                        onClick={() => editor.chain().focus().setTextAlign('left').run()}
                        isActive={editor.isActive({ textAlign: 'left' })}
                    />
                    <ToolbarButton
                        icon={AlignCenter}
                        label="居中"
                        onClick={() => editor.chain().focus().setTextAlign('center').run()}
                        isActive={editor.isActive({ textAlign: 'center' })}
                    />
                    <ToolbarButton
                        icon={AlignRight}
                        label="右对齐"
                        onClick={() => editor.chain().focus().setTextAlign('right').run()}
                        isActive={editor.isActive({ textAlign: 'right' })}
                    />
                </div>

                <Separator orientation="vertical" className="h-4 bg-black/10 mx-2" />

                {/* 列表与插入 */}
                <div className="flex items-center gap-0.5">
                    <ToolbarButton
                        icon={ListOrdered}
                        label="有序列表"
                        onClick={() => editor.chain().focus().toggleOrderedList().run()}
                        isActive={editor.isActive('orderedList')}
                    />
                    <ToolbarButton
                        icon={List}
                        label="无序列表"
                        onClick={() => editor.chain().focus().toggleBulletList().run()}
                        isActive={editor.isActive('bulletList')}
                    />
                </div>

                <div className="ml-auto flex items-center gap-1">
                    <ToolbarButton
                        icon={Undo}
                        label="撤销"
                        onClick={() => editor.chain().focus().undo().run()}
                        disabled={!editor.can().undo()}
                    />
                    <ToolbarButton
                        icon={Redo}
                        label="重做"
                        onClick={() => editor.chain().focus().redo().run()}
                        disabled={!editor.can().redo()}
                    />
                </div>
            </header>

            {/* 编辑区域 */}
            <ScrollArea className="flex-1 w-full">
                <div className="max-w-4xl mx-auto p-12 min-h-[calc(100vh-14rem)] flex flex-col">
                    {/* 标题输入 */}
                    <Input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="在此输入标题"
                        className="text-4xl font-bold bg-transparent border-none shadow-none focus-visible:ring-0 h-auto placeholder:text-black/10 text-black/80 mb-8 "
                    />
                    {/* Tiptap 正文编辑 */}
                    <EditorContent editor={editor} className="flex-1 w-full" />
                    <div className="w-full px-10 mb-32">
                        {cardDetail?.card && noteDetail.cardId && (
                            <div
                                onClick={() => navigate('/search', { state: { from: '/note' } })}
                                className="mx-auto max-w-4xl bg-[#FFFDE7]/80 hover:bg-[#FFFDE7] border border-orange-900/5 shadow-sm hover:shadow-md hover:-translate-y-0.5 rounded-xl p-4 px-6 cursor-pointer transition-all duration-300 flex items-center justify-between group backdrop-blur-sm"
                            >
                                <div className="flex flex-col gap-1.5">
                                    <div className="flex items-center gap-3 text-lg text-black/80 font-medium font-sans">
                                        <span>{cardDetail.card.japaneseContent}</span>
                                        <span className="text-black/20 text-sm font-light">|</span>
                                        <span className="font-normal">{cardDetail.card.reading}</span>
                                        {cardDetail.card.pitchAccent && (
                                            <span className="text-xs border border-black/30 rounded-full w-5 h-5 flex items-center justify-center text-black/50 font-sans">
                                                {cardDetail.card.pitchAccent}
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-black/60 leading-none">
                                        <span className="text-black/40 font-medium">[{cardDetail.card.partOfSpeech}]</span>
                                        <span className="line-clamp-1 opacity-90 max-w-md">{cardDetail.card.chineseDefinition}</span>
                                    </div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-black/20 group-hover:text-black/40 transition-colors" />
                            </div>
                        )}
                    </div>
                </div>

            </ScrollArea>

            {/* 底部操作栏 */}
            <footer className="h-20 grid grid-cols-3 items-center px-10 bg-white/10 backdrop-blur-md sticky bottom-0 z-10 w-full">
                <div className="flex justify-start">
                    {/* <Button
                        variant="ghost"
                        className="text-red-400 hover:text-red-500 hover:bg-red-50/50 gap-2 px-4 rounded-xl"
                        onClick={handleDelete}
                    >
                        <Trash2 className="h-5 w-5" />
                        <span className="font-medium">删除笔记</span>
                    </Button> */}
                </div>

                <div className="flex justify-center align-center text-center ">
                    <Button
                        disabled={!title.trim()}
                        className="rounded-full h-12 px-14 bg-[#FF5A5F] hover:bg-[#ff444a] text-white shadow-xl shadow-red-500/20 text-xl font-bold transition-all active:scale-95"
                        onClick={handleSave}
                    >
                        <div className="flex items-center">
                            <Save className="h-4 w-4 mr-2 mt-1" />
                            <p>保存</p>
                        </div>
                    </Button>
                </div>

                <div className="flex justify-end">
                    {/* 占位 */}
                </div>
            </footer>
        </div>
    );
}

export default NoteAddOrDetail;