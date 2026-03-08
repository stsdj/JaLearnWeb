import { cn } from '~/lib/utils';
import { Card } from '~/components/ui/card';
import { ScrollArea } from '~/components/ui/scroll-area';
import { useListenReadStore } from '~/store/listenReadStore';
import { useShallow } from 'zustand/react/shallow';
import { useState, useEffect } from 'react';

export function ListeningList() {
    const { listenReadList, getListenReadList, getListenReadDetail } = useListenReadStore(useShallow((state) => ({
        listenReadList: state.listenReadList,
        getListenReadList: state.getListenReadList,
        getListenReadDetail: state.getListenReadDetail,
    })));
    const [isActive, setIsActive] = useState(true);
    useEffect(() => {
        try {
            getListenReadList({ articleType: "anime" });
        } catch (error) {
            console.error("获取听力失败:", error);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const changeType = (type: string) => {
        getListenReadList({ articleType: type });
    };
    return (
        <Card className="listening-list-card">
            <div className="listening-list-header">
                <h4 className="listening-list-title">
                    {/* Using a placeholder for queue_music if Material Symbol not avail, or lucide equivalent */}
                    <span className="text-primary">🎵</span>
                    听力列表
                </h4>
                <span className="listening-list-counter">
                    {listenReadList.total}
                </span>
            </div>
            {/* <div className="listening-list-search-wrapper">
                <Search className="listening-list-search-icon " />
                <Input
                    className="listening-list-search-input pl-13"
                    placeholder="搜索听力..."
                />
            </div> */}
            <div className="listening-list-filter-row">
                <button
                    onClick={() => {
                        setIsActive(true);
                        changeType("anime")
                    }}
                    className={cn(
                        "listening-list-filter-btn",
                        isActive && "active"
                    )}
                >
                    动漫
                </button>
                <button
                    onClick={() => {
                        setIsActive(false);
                        changeType("news")
                    }}
                    className={cn(
                        "listening-list-filter-btn",
                        !isActive && "active"
                    )}
                >
                    新闻
                </button>
            </div>

            <ScrollArea className="flex-1 mr-2 pr-2">
                <div className="flex flex-col gap-3">
                    {listenReadList.list.map((item) => {
                        return (
                            <div
                                onClick={() => {
                                    getListenReadDetail(item.id);
                                }}
                                key={item.id}
                                className={cn(
                                    "listening-list-item group",
                                )}
                            >
                                <div
                                    className="listening-list-cover"
                                >
                                    {(
                                        <div className="listening-list-cover-overlay">
                                            <span className="text-white text-lg animate-pulse">📊</span>
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start mb-0.5">
                                        <p
                                            className={cn(
                                                "listening-list-tag",
                                            )}
                                        >
                                            {item.articleType === 'anime' ? '动漫' : '新闻'}
                                        </p>
                                    </div>
                                    <p className={cn(
                                        "listening-list-item-title",
                                        "group-hover:text-primary line-clamp-2 whitespace-normal",
                                    )}>
                                        {item.title}
                                    </p>
                                    {/* <p className="text-xs text-muted-foreground mt-1 truncate">
                                        {item.content}
                                    </p> */}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </ScrollArea>
        </Card>
    );
}
