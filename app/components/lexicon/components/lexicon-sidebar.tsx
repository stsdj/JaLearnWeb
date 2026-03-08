import { useEffect, useState } from "react";
import {
    PlusCircle,
    LayoutGrid,
    Filter,
    ChevronDown,
    FileText, // 使用 FileText 图标作为列表浏览图标
    Delete,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/utils/cn";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCategoryStore } from "~/store/categoryStore";
import { useShallow } from 'zustand/react/shallow';
import { useTagSelect } from "@/hooks/use-tag-select";
import { LexiconAdd } from "./lexicon-add";

export function LexiconSidebar() {
    const { selected: selectedCategoryType, handleSelect, reset } = useTagSelect<string>({
        onSelect: (type) => {
            if (type === null) {
                getCategories({ type: "" });
            } else {
                getCategories({ type });
            }
        }
    });
    const [isAddOpen, setIsAddOpen] = useState(false);
    const { categoryList, getCategories, deleteCategory, categoryType, setSelectedCategoryId, categoriesId } = useCategoryStore(useShallow((state) => ({
        categoryList: state.categoryList,
        getCategories: state.getCategories,
        deleteCategory: state.deleteCategory,
        categoryType: state.categoryType,
        setSelectedCategoryId: state.setSelectedCategoryId,
        categoriesId: state.categoriesId,
    })));
    useEffect(() => {
        try {
            getCategories({ type: "" });
        } catch (error) {
            console.error("获取词库失败:", error);
        }
        return () => {
            reset();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (
        <aside className="lexicon-sidebar-container">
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
                            onClick={() => setIsAddOpen(true)}
                        >
                            <PlusCircle className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary transition-colors">
                            <LayoutGrid className="w-4 h-4" />
                        </Button>
                    </div>
                </div>

                <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="lexicon-filter-btn" onClick={() => reset()}>
                        <div className="flex items-center gap-1">
                            <span>全部</span>
                        </div>
                    </Button>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className="lexicon-filter-btn">
                                <div className="flex items-center gap-1">
                                    <Filter className="w-3 h-3" />
                                    <span>{selectedCategoryType || "选择标签"}</span>
                                </div>
                                <ChevronDown className="w-3 h-3" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-32">
                            {
                                categoryType.map((item) => (
                                    <DropdownMenuItem key={item.id} onClick={() => handleSelect(item.categoryType)} >{item.categoryType}</DropdownMenuItem>
                                ))
                            }
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            {/* 词库列表区域 */}
            <ScrollArea className="flex-1">
                <div className="px-3 py-2 space-y-1">
                    {categoryList.length > 0 ? (
                        categoryList.map((item) => (
                            <div
                                key={item.id}
                                onClick={() => setSelectedCategoryId(item.id ?? null)}
                                className={cn(
                                    "lexicon-list-item h-auto py-3 items-start",
                                    categoriesId === item.id && "lexicon-list-item-active"
                                )}
                            >
                                {/* 根据用户要求，列表浏览图标保留为文件图标 */}
                                <FileText className={cn(
                                    "w-4 h-4 shrink-0 transition-transform duration-300 group-hover:scale-110",
                                    "text-yellow-500 fill-yellow-500/20"
                                )} />

                                <div className="flex items-center gap-2 overflow-hidden flex-1">
                                    {/* 类型 Badge 在前 */}
                                    <span className="shrink-0 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-primary/10 text-primary border border-primary/20">
                                        {item.categoryType}
                                    </span>
                                    {/* 名称在后 */}
                                    <span className="font-medium text-sm text-foreground whitespace-normal break-all">{item.categoryName}</span>
                                </div>

                                <Delete
                                    className="w-4 h-4 ml-auto text-muted-foreground hover:text-red-500 transition-colors shrink-0"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        deleteCategory({ id: item.id });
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

            {/* 新建词库弹窗 */}
            <LexiconAdd open={isAddOpen} onOpenChange={setIsAddOpen} />
        </aside >
    );
}

