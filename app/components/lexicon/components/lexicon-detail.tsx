import { useMemo, useState, useEffect } from "react";
import {
    Edit3,
    Filter,
    FileText,
    Delete,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCategoryStore } from "~/store/categoryStore";
import { useCollectStore } from "~/store/collectStore";
import { useCardStore } from "~/store/cardStore";
import { useShallow } from 'zustand/react/shallow';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
export function LexiconDetail() {
    // 从 store 中获取选中的词库ID、列表数据和选择操作
    const { categoriesId, categoryList, setSelectedCategoryId } = useCategoryStore(useShallow((state) => ({
        categoriesId: state.categoriesId,
        categoryList: state.categoryList,
        setSelectedCategoryId: state.setSelectedCategoryId,
    })));
    const { getWordFavoriteList, wordFavoriteList, getExampleFavoriteList, exampleFavoriteList, deleteWordFavorite, deleteExampleFavorite } = useCollectStore(useShallow((state) => ({
        getWordFavoriteList: state.getWordFavoriteList,
        wordFavoriteList: state.wordFavoriteList,
        getExampleFavoriteList: state.getExampleFavoriteList,
        exampleFavoriteList: state.exampleFavoriteList,
        deleteWordFavorite: state.deleteWordFavorite,
        deleteExampleFavorite: state.deleteExampleFavorite,
    })));
    const { getCardDetail } = useCardStore(useShallow((state) => ({
        getCardDetail: state.getCardDetail,
    })));
    // 根据 ID 查找当前选中的词库信息
    const selectedCategory = useMemo(() =>
        categoryList.find((c) => c.id === categoriesId),
        [categoryList, categoriesId]
    );

    // 过滤类型的本地状态：'Word' | 'Sentence' | null
    const [filterType, setFilterType] = useState<"Word" | "Sentence" | "">("");

    // 当选中的词库改变时，重置过滤类型为默认值
    useEffect(() => {
        setFilterType(""); // 重置为默认，如需改为例句可改为 "Sentence"
    }, [categoriesId]);

    // 根据选中的词库和过滤类型获取收藏列表
    useEffect(() => {
        if (!categoriesId) return;
        if (filterType === "Word" || filterType === "") {
            getWordFavoriteList({
                page: 1,
                pageSize: 10,
                categoryId: categoriesId,
            });
        } else if (filterType === "Sentence") {
            getExampleFavoriteList({
                page: 1,
                pageSize: 10,
                categoryId: categoriesId,
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [categoriesId, filterType]);
    // 如果未找到对应词库（例如已被删除），则不渲染
    if (!selectedCategory) {
        return null;
    }
    const handleCardClick = async (id: number) => {
        try {
            await getCardDetail({ id });
        } catch (error) {
            console.error('获取卡片详细失败:', error);
        }
    }
    return (
        // 详情页主容器：使用 app.css 中定义的类名
        <aside className="lexicon-detail-container">
            {/* 顶部面包屑导航：实现返回功能，参考 favorites.png 顶部的 "收藏 > Title" 样式 */}
            <nav className="lexicon-detail-breadcrumb">
                <span
                    className="lexicon-detail-breadcrumb-link"
                    onClick={() => setSelectedCategoryId(null)}
                >
                    默认
                </span>
                <span className="text-muted-foreground/60">&gt;</span>
                <span className="text-foreground">{selectedCategory.categoryName}</span>
            </nav>

            {/* 头部区域：包含封面、标题、用户信息及操作栏 */}
            <div className="lexicon-detail-header">
                {/* 头部主要内容区：左侧信息 + 右侧操作按钮 */}
                <div className="lexicon-detail-header-main">

                    {/* 信息包装器：封面图 + 文本信息 */}
                    <div className="lexicon-detail-info-wrapper">
                        {/* 封面图片：使用 public/favorites.png */}
                        <img
                            src="/favorites.png"
                            alt="Favorites"
                            className="lexicon-detail-cover-image"
                        />

                        {/* 文本信息列：标题和用户信息 */}
                        <div className="lexicon-detail-text-col">
                            {/* 词库标题 */}
                            <h2 className="lexicon-detail-title">{selectedCategory.categoryName}</h2>

                            {/* 用户信息行：头像 + 名称 */}
                            <div className="lexicon-detail-user-row">
                                {/* <Avatar className="lexicon-detail-avatar">
                                    <AvatarFallback></AvatarFallback>
                                </Avatar> */}
                                {/* 暂时使用 Mock 数据，后续可从 API 获取创建者信息 */}
                                <span></span>
                            </div>
                        </div>
                    </div>

                    {/* 右侧操作栏：仅保留编辑按钮 */}
                    <div className="lexicon-detail-actions">
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                            <Edit3 className="w-5 h-5" />
                        </Button>
                    </div>
                </div>

                {/* 过滤工具栏行 */}
                <div className="lexicon-detail-filter-row">
                    {/* 左侧：列表总数统计（去除下箭头） */}
                    <div className="flex items-center gap-1 text-sm font-medium text-foreground">
                        <span>默认 (共50项)</span>
                    </div>

                    {/* 右侧：过滤下拉菜单 */}
                    <div className="flex gap-2">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm" className="lexicon-filter-btn">
                                    <div className="flex items-center gap-1">
                                        <Filter className="w-3 h-3" />
                                        <span>{filterType === "Sentence" ? "例句" : filterType === "Word" ? "单词" : "默认"}</span>
                                    </div>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-32">
                                <DropdownMenuItem onClick={() => setFilterType("Sentence")}>例句</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setFilterType("Word")}>单词</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setFilterType("")}>默认</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </div>

            {/* 内容列表滚动区域 */}
            <ScrollArea className="flex-1 bg-background/50">
                <div className="p-2 space-y-2">
                    {/* 模拟列表数据循环渲染 */}
                    {filterType === "Word" || filterType === "" ? wordFavoriteList.list.map((item) => (
                        <div key={item.id} className="p-3 rounded-lg border border-border bg-card hover:bg-accent/50 transition-colors cursor-pointer group">
                            <div className="flex items-start gap-3">
                                {/* 类型图标 */}
                                <div className="p-2 rounded-md bg-primary/10 text-primary">
                                    <FileText className="w-4 h-4" />
                                </div>
                                {/* 文本内容 */}
                                <div onClick={() => handleCardClick(item.id)} className="flex flex-col gap-1 w-full">
                                    <div className="flex items-center gap-2 text-base text-black/80 font-medium font-sans flex-wrap">
                                        <span>{item.japaneseContent}</span>
                                        <span className="text-black/20 text-xs font-light">|</span>
                                        <span className="font-normal text-sm">{item.reading}</span>
                                        {item.pitchAccent && (
                                            <span className="text-[10px] border border-black/30 rounded-full w-4 h-4 flex items-center justify-center text-black/50 font-sans">
                                                {item.pitchAccent}
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-black/60 leading-none">
                                        <span className="text-black/40 font-medium">[{item.partOfSpeech}]</span>
                                        <span className="line-clamp-1 opacity-90">{item.chineseDefinition}</span>
                                    </div>
                                </div>
                                <div className="p-2">
                                    <Delete className="w-4 h-4" onClick={() => deleteWordFavorite({ collectionId: item.collectionId })} />
                                </div>
                            </div>
                        </div>
                    )) : exampleFavoriteList.list.map((item) => (
                        <div key={item.id} className="p-3 rounded-lg border border-border bg-card hover:bg-accent/50 transition-colors cursor-pointer group">
                            <div className="flex items-start gap-3">
                                {/* 类型图标 */}
                                <div className="p-2 rounded-md bg-primary/10 text-primary">
                                    <FileText className="w-4 h-4" />
                                </div>
                                {/* 文本内容 */}
                                <div className="flex flex-col gap-1 w-full min-w-0">
                                    {/* 主要日文内容：优先显示带注音的 HTML，限制一行 */}
                                    <div className="flex items-center text-sm text-foreground font-medium">
                                        <div
                                            className="line-clamp-1 break-all"
                                            dangerouslySetInnerHTML={{ __html: item.sentenceFurigana || item.sentenceText }}
                                        />
                                    </div>
                                    {/* 中文翻译：限制一行 */}
                                    <div className="text-xs text-muted-foreground line-clamp-1">
                                        {item.translation}
                                    </div>
                                </div>
                                <div className="p-2 ">
                                    <Delete className="w-4 h-4" onClick={() => deleteExampleFavorite({ collectionId: item.collectionId })} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollArea>
        </aside>
    );
}
