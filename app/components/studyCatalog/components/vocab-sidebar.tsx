import { useEffect, useState, useRef, useCallback } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCardStore } from "~/store/cardStore";
import { useShallow } from "zustand/react/shallow";
import { cn } from "@/lib/utils";
import type { Card } from "~/types/models";
import { useStudyCatalogStore } from "~/store/studyCatalog";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * 单词列表侧边栏组件
 * 实现无限滚动加载功能，展示高频词汇
 */
export function VocabSidebar() {
    // 从 Store 获取 actions 和 state
    const { getCardList, getCardDetail, cardDetail, isLoading } = useCardStore(useShallow((state) => ({
        getCardList: state.getCardList,
        getCardDetail: state.getCardDetail,
        cardDetail: state.cardDetail,
        isLoading: state.isLoading
    })));

    // 从 studyCatalog Store 获取 selectedTagId
    const { setSelectedContentId, selectedTagId, selectedLevel } = useStudyCatalogStore(useShallow((state) => ({
        setSelectedContentId: state.setSelectedContentId,
        selectedTagId: state.selectedTagId,
        selectedLevel: state.selectedLevel,
    })));

    // 本地状态：存储累积的单词列表
    const [items, setItems] = useState<Card[]>([]);
    // 当前页码
    const [page, setPage] = useState(1);
    // 是否还有更多数据
    const [hasMore, setHasMore] = useState(true);

    // 引用 IntersectionObserver 实例
    const observer = useRef<IntersectionObserver | null>(null);

    /**
     * 最后一个元素的 Ref 回调
     * 当最后一个元素进入视口时，触发加载下一页
     */
    const lastElementRef = useCallback((node: HTMLDivElement) => {
        // 如果正在加载，不进行观察
        if (isLoading) return;

        // 断开旧的观察
        if (observer.current) observer.current.disconnect();

        // 创建新的观察者
        observer.current = new IntersectionObserver(entries => {
            // 如果元素可见且还有更多数据，增加页码
            if (entries[0].isIntersecting && hasMore) {
                setPage(prevPage => prevPage + 1);
            }
        });

        // 开始观察新节点
        if (node) observer.current.observe(node);
    }, [isLoading, hasMore]);

    /**
     * 获取词汇数据的异步函数
     * @param pageNum 页码
     */
    const fetchVocab = async (pageNum: number) => {
        try {
            // 调用 API 获取数据，传入 tagId 进行筛选
            await getCardList({ pageNum: pageNum, pageSize: 20, keyword: "", tagId: selectedTagId ?? undefined });

            // 获取最新 store 数据
            const currentList = useCardStore.getState().cardList;

            if (currentList.list.length === 0) {
                setHasMore(false);
            } else {
                setItems(prev => {
                    // 去重逻辑：过滤掉 id 已存在的项
                    const newItems = currentList.list.filter(item => !prev.some(p => p.id === item.id));
                    return [...prev, ...newItems];
                });
                // 如果返回数据少于 pageSize，说明没有更多数据了
                if (currentList.list.length < 20) {
                    setHasMore(false);
                }
            }
        } catch (error) {
            console.error("Failed to fetch vocab list", error);
        }
    };

    // 当 tagId 变化时，重置列表并重新加载
    useEffect(() => {
        // 重置状态
        setItems([]);
        setPage(1);
        setHasMore(true);

        // 只有当 selectedTagId 有值时才加载数据
        if (selectedTagId) {
            fetchVocab(1);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedTagId]); // 监听 tagId 变化

    // 监听页码变化加载更多（页码>1时）
    useEffect(() => {
        if (page > 1 && selectedTagId) {
            fetchVocab(page);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page]);

    /**
     * 处理卡片点击事件
     * @param id 卡片ID
     */
    const handleCardClick = async (id: number) => {
        try {
            await getCardDetail({ id });
        } catch (error) {
            console.error('获取卡片详细失败:', error);
        }
    };

    return (
        <aside className="w-[320px] bg-[#fdfdfd] border-r flex flex-col h-full overflow-hidden min-h-0">
            {/* 顶部标题栏 */}
            <div className="p-4 border-b flex items-center gap-2">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedContentId(null)}
                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                >
                    <ChevronLeft className="h-4 w-4" />
                </Button>
                <div className="font-semibold text-gray-900">{selectedLevel} 高频词汇</div>
            </div>

            {/* 滚动列表区域 */}
            <ScrollArea className="flex-1 h-full">
                <div className="flex flex-col gap-2 p-3">
                    {items.map((item, index) => (
                        <div
                            // 最后一个元素绑定 ref 用于无限滚动检测
                            ref={index === items.length - 1 ? lastElementRef : null}
                            key={item.id}
                            onClick={() => handleCardClick(item.id)}
                            className={cn(
                                "rounded-xl p-3 cursor-pointer flex items-center justify-between group border transition-all duration-200",
                                cardDetail?.card?.id === item.id
                                    ? "bg-blue-50 border-blue-200 shadow-sm"
                                    : "bg-white border-transparent hover:bg-gray-50 hover:border-gray-100"
                            )}
                        >
                            <div className="flex flex-col gap-1 w-full">
                                {/* 单词信息行：日文 | 假名 [音调] */}
                                <div className="flex items-center gap-2 text-base text-gray-900 font-medium font-sans flex-wrap">
                                    <span>{item.japaneseContent}</span>
                                    <span className="text-gray-300 text-xs font-light">|</span>
                                    <span className="font-normal text-sm text-gray-600">{item.reading}</span>
                                    {item.pitchAccent && (
                                        <span className="text-[10px] border border-gray-200 rounded-full w-4 h-4 flex items-center justify-center text-gray-400 font-sans bg-gray-50">
                                            {item.pitchAccent}
                                        </span>
                                    )}
                                </div>
                                {/* 释义信息行：[词性] 中文含义 */}
                                <div className="flex items-center gap-2 text-xs text-muted-foreground leading-none mt-1">
                                    <span className="bg-gray-100 px-1 py-0.5 rounded text-gray-500 font-medium">[{item.partOfSpeech}]</span>
                                    <span className="line-clamp-1 opacity-90">{item.chineseDefinition}</span>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* 加载状态提示 */}
                    {isLoading && (
                        <div className="py-4 text-center text-xs text-muted-foreground">
                            加载中...
                        </div>
                    )}

                    {/* 到底提示 */}
                    {!hasMore && items.length > 0 && (
                        <div className="py-4 text-center text-xs text-muted-foreground bg-gray-50/50 rounded-lg mx-2">
                            - 到底啦 -
                        </div>
                    )}
                </div>
            </ScrollArea>
        </aside>
    );
}
