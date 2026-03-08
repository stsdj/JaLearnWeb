
import { useEffect } from "react";
import {
    PlusCircle,
    Filter,
    ChevronDown,
    StickyNote, // 使用 StickyNote 作为笔记图标
    Delete,
    Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/utils/cn";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNoteStore } from "@/store/noteStore";
import { useCategoryStore } from "@/store/categoryStore";
import { useShallow } from "zustand/shallow";
import { useCompositionSearch } from "@/hooks/use-composition-search";
import { useTagSelect } from "@/hooks/use-tag-select";
export function NoteSidebar() {
    const { selected, handleSelect, reset } = useTagSelect<number>({
        onSelect: (id) => {
            if (id === null) {
                // 重置时清空搜索关键词和分类
                getNoteList({ keyword: "", categoryId: null });
            } else {
                getNoteList({ categoryId: id });
            }
        }
    });
    const { inputProps } = useCompositionSearch({
        onSearch: (keyword: string) => {
            getNoteList({ keyword, categoryId: selected });
        },
    });
    const { getCategories, categoryType } = useCategoryStore(useShallow((state) => ({
        getCategories: state.getCategories,
        categoryType: state.categoryType,
    })));
    const { noteList, getNoteList, deleteNote, detailNote, noteId } = useNoteStore(useShallow((state) => ({
        noteList: state.noteList,
        getNoteList: state.getNoteList,
        deleteNote: state.deleteNote,
        detailNote: state.detailNote,
        noteId: state.noteId,
    })));
    useEffect(() => {
        try {
            getCategories({ type: "" });
            getNoteList({ keyword: "" });
        } catch (error) {
            console.error("获取词库失败:", error);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    useEffect(() => {
        if (!noteId) return;
        detailNote(noteId);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [noteId]);
    return (
        <aside className="note-sidebar-container">
            {/* 顶部操作区域 */}
            <div className="p-4 border-b border-border space-y-3">
                <div className="flex items-center justify-between text-muted-foreground">
                    <div className="flex items-center gap-1 cursor-pointer hover:text-foreground text-sm font-medium">
                        <span>默认</span>
                        <ChevronDown className="w-4 h-4" />
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 hover:text-primary transition-colors"
                            onClick={() => {
                                useNoteStore.setState({
                                    isNoteAddOpen: true,
                                    noteDetail: {
                                        id: null,
                                        userId: null,
                                        title: '新建的笔记',
                                        content: '',
                                        categoryId: null,
                                        cardId: null,
                                    }
                                });
                            }}
                        >
                            <PlusCircle className="w-4 h-4" />
                        </Button>
                        {/* <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary transition-colors">
                            <LayoutGrid className="w-4 h-4" />
                        </Button> */}
                    </div>
                </div>
                <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="搜索词库..."
                        className="pl-8 h-9 bg-background/50 focus:bg-background transition-colors"
                        {...inputProps}
                    />
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="lexicon-filter-btn" onClick={() => {
                        reset();
                    }}>
                        <div className="flex items-center gap-1">
                            <span>全部</span>
                        </div>
                    </Button>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className="lexicon-filter-btn">
                                <div className="flex items-center gap-1">
                                    <Filter className="w-3 h-3" />
                                    <span>{selected ? categoryType.find(c => c.id === selected)?.categoryType : "选择标签"}</span>
                                </div>
                                <ChevronDown className="w-3 h-3" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-32">
                            {
                                categoryType.map((item) => (
                                    <DropdownMenuItem key={item.id} onClick={() => {
                                        handleSelect(item.id);
                                    }} >{item.categoryType}</DropdownMenuItem>
                                ))
                            }
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            {/* 笔记列表区域 */}
            <ScrollArea className="flex-1">
                <div className="p-2 space-y-1">
                    {noteList.list.length > 0 ? (
                        noteList.list.map((item) => (
                            <div
                                key={item.id}
                                onClick={async () => {
                                    if (item.id) {
                                        await detailNote(item.id);
                                        useNoteStore.setState({ isNoteAddOpen: true });
                                    }
                                }}
                                className={cn(
                                    "note-list-item h-auto py-3 items-start",
                                    "note-list-item-active"
                                )}
                            >
                                {/* 使用贴纸笔记图标进一步区分笔记与词库 */}
                                <StickyNote className={cn(
                                    "w-4 h-4 shrink-0 transition-transform duration-300 group-hover:scale-110",
                                    "text-indigo-500 fill-indigo-500/20"
                                )} />

                                <div className="flex flex-col gap-1 overflow-hidden flex-1">
                                    <span className="font-medium text-sm text-foreground whitespace-normal break-all">{item.title}</span>
                                    {item.categoryId && (
                                        <div className="flex">
                                            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-primary/10 text-primary border border-primary/20">
                                                {categoryType.find(c => c.id === item.categoryId)?.categoryType || "未分类"}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <Delete
                                    className="w-4 h-4 ml-auto text-muted-foreground hover:text-red-500 transition-colors shrink-0"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        deleteNote({ id: item.id });
                                    }}
                                />
                            </div>
                        ))
                    ) : (
                        <div className="flex items-center justify-center p-8">
                            <span className="text-muted-foreground text-sm">暂无词库</span>
                        </div>
                    )}
                </div>
            </ScrollArea>
        </aside>
    );
}

