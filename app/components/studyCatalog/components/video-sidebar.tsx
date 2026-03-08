import { useEffect, useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useListenReadStore } from "~/store/listenReadStore";
import { useShallow } from "zustand/shallow";
import { cn } from "@/lib/utils";
import { useStudyCatalogStore } from "~/store/studyCatalog";
import { PlayCircle } from "lucide-react";

export function VideoSidebar() {
    const { 
        listenReadList, 
        getListenReadList, 
        getListenReadDetail, 
        listenReadDetail 
    } = useListenReadStore(
        useShallow((state) => ({
            listenReadList: state.listenReadList,
            getListenReadList: state.getListenReadList,
            getListenReadDetail: state.getListenReadDetail,
            listenReadDetail: state.listenReadDetail,
        }))
    );

    const { selectedLevel } = useStudyCatalogStore(
        useShallow((state) => ({
            selectedLevel: state.selectedLevel,
        }))
    );

    const [isLoadingList, setIsLoadingList] = useState(false);

    // 加载列表
    useEffect(() => {
        const fetchList = async () => {
            if (selectedLevel ) {
                setIsLoadingList(true);
                try {
                    // 映射 selectedLevel 到 articleType
                    // 这里假设 selectedLevel (如 "N2", "N1") 直接作为 articleType
                    // 如果是 "N4N5"，可能需要后端支持该字符串或者前端拆分，这里先传原值
                    await getListenReadList({ 
                        pageNum: 1, 
                        pageSize: 100, // 暂时获取较多数据
                        articleType: selectedLevel 
                    });
                } catch (error) {
                    console.error("Failed to fetch video list", error);
                } finally {
                    setIsLoadingList(false);
                }
            }
        };

        fetchList();
    }, [selectedLevel, getListenReadList]);

    const handleItemClick = (id: number) => {
        getListenReadDetail(id);
    };

    return (
        <aside className="w-[320px] bg-[#fdfdfd] border-r flex flex-col h-full overflow-hidden min-h-0">
             <div className="p-4 border-b">
                 <h2 className="font-semibold text-gray-900">{selectedLevel} 听读资源</h2>
                 <p className="text-xs text-muted-foreground mt-1">共 {listenReadList.total} 个视频</p>
             </div>
             
             <ScrollArea className="flex-1 h-full">
                <div className="flex flex-col gap-2 p-3">
                    {isLoadingList ? (
                        <div className="py-8 text-center text-xs text-muted-foreground">加载中...</div>
                    ) : listenReadList.list.length > 0 ? (
                        listenReadList.list.map((item) => (
                            <div
                                key={item.id}
                                onClick={() => handleItemClick(item.id)}
                                className={cn(
                                    "rounded-xl p-3 cursor-pointer flex items-start gap-3 group border transition-all duration-200",
                                    listenReadDetail?.id === item.id
                                        ? "bg-blue-50 border-blue-200 shadow-sm"
                                        : "bg-white border-transparent hover:bg-gray-50 hover:border-gray-100"
                                )}
                            >
                                <div className={cn(
                                    "mt-1 p-1.5 rounded-full",
                                    listenReadDetail?.id === item.id ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-400 group-hover:text-blue-500 group-hover:bg-blue-50 transition-colors"
                                )}>
                                    <PlayCircle className="h-4 w-4" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className={cn(
                                        "text-sm font-medium leading-snug mb-1",
                                        listenReadDetail?.id === item.id ? "text-blue-900" : "text-gray-900"
                                    )}>
                                        {item.title}
                                    </h4>
                                    <p className="text-xs text-muted-foreground line-clamp-2">
                                        {/* 如果有摘要可以显示摘要，目前显示部分内容或空 */}
                                        {item.content ? item.content.substring(0, 30) : "无简介"}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="py-20 text-center flex flex-col items-center text-muted-foreground">
                            <span className="text-sm">暂无视频资源</span>
                        </div>
                    )}
                </div>
             </ScrollArea>
        </aside>
    );
}
