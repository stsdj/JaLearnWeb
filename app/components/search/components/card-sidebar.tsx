import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCardStore } from "~/store/cardStore";
import { useShallow } from 'zustand/react/shallow';
import { useEffect } from 'react';
import { useCompositionSearch } from "@/hooks/use-composition-search";
import { cn } from "@/lib/utils";
export function CardSidebar() {
    const { cardList, searchKeyword, getCardList, clearSearchKeyword, getCardDetail, cardDetail } = useCardStore(useShallow((state) => ({
        cardList: state.cardList,
        searchKeyword: state.searchKeyword,
        getCardList: state.getCardList,
        clearSearchKeyword: state.clearSearchKeyword,
        getCardDetail: state.getCardDetail,
        cardDetail: state.cardDetail,
    })));
    const { value, setValue, inputProps } = useCompositionSearch({
        onSearch: (keyword: string) => {
            getCardList({ keyword });
        },
        initialValue: searchKeyword
    });
    // 组件挂载时，如果有关键词，自动执行搜索
    useEffect(() => {
        if (searchKeyword) {
            const input = document.querySelector('.search-sidebar-input') as HTMLInputElement;
            input?.focus();
            getCardList({ keyword: searchKeyword });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // 仅挂载时执行一次


    const handleCardClick = async (id: number) => {
        try {
            await getCardDetail({ id });
        } catch (error) {
            console.error('获取卡片详细失败:', error);
        }
    };
    return (
        <aside className="search-sidebar-container">
            <div className="search-input-wrapper">
                {/* 搜索框 */}
                <div className="relative w-full">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                        <Search className="size-5 text-muted-foreground" />
                    </div>
                    <Input
                        className="search-sidebar-input h-12 pl-16"
                        placeholder="搜索日语单词..."
                        {...inputProps}
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                        <button className="flex items-center justify-center rounded-full p-1 text-muted-foreground hover:text-foreground">
                            <X className="size-4" onClick={() => { setValue(''); clearSearchKeyword(); }} />
                        </button>
                    </div>
                </div>
            </div>

            {/* 结果列表 */}
            <ScrollArea className="flex-1">
                <div className="flex flex-col gap-3 p-3">
                    {value !== '' ?
                        cardList.list.map((item) => (
                            <div
                                key={item.id}
                                onClick={() => handleCardClick(item.id)}
                                className={cn(
                                    "rounded-xl p-3 cursor-pointer flex items-center justify-between group backdrop-blur-sm border transition-colors duration-200",
                                    cardDetail?.card?.id === item.id
                                        ? "bg-blue-100/80 border-blue-200"
                                        : "bg-[#f7fafe]/80 border-orange-900/5 hover:bg-[#f0f7ff]"
                                )}
                            >
                                <div className="flex flex-col gap-1 w-full">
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
                            </div>
                        )) : <div className="flex items-center justify-center mt-20 text-muted-foreground font-medium text-lg">快来查找单词吧~</div>}
                </div>
            </ScrollArea>
        </aside>
    );
}
