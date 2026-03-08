import { useEffect, useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useShadowStore } from "~/store/shadowStore";
import { useShallow } from "zustand/react/shallow";
import { cn } from "@/lib/utils";
import { useStudyCatalogStore } from "~/store/studyCatalog";
import { Pencil } from "lucide-react";

/**
 * 跟写列表侧边栏组件
 * 展示可用的跟写素材，支持切换系统/用户来源
 */
/**
 * 跟写列表侧边栏组件
 * 展示可用的跟写素材，仅展示系统推荐内容，并根据选中的等级进行过滤
 */
export function ShadowingSidebar() {
    const {
        materialList,
        getMaterialList,
        selectedMaterial,
        setSelectedMaterial,
    } = useShadowStore(
        useShallow((state) => ({
            materialList: state.materialList,
            getMaterialList: state.getMaterialList,
            selectedMaterial: state.selectedMaterial,
            setSelectedMaterial: state.setSelectedMaterial,
        }))
    );

    const { selectedLevel } = useStudyCatalogStore(
        useShallow((state) => ({
            selectedLevel: state.selectedLevel,
        }))
    );

    const [isLoadingList, setIsLoadingList] = useState(false);

    // 加载列表数据
    useEffect(() => {
        const fetchList = async () => {
            if (selectedLevel) {
                setIsLoadingList(true);
                try {
                    // 使用 selectedLevel 作为 shadowingMaterialType 进行过滤
                    // source 固定为 "system"
                    await getMaterialList({
                        pageNum: 1,
                        pageSize: 20,
                        source: "system",
                        shadowingMaterialType: selectedLevel
                    });
                } catch (error) {
                    console.error("无法获取跟写素材列表", error);
                } finally {
                    setIsLoadingList(false);
                }
            }
        };

        fetchList();
    }, [selectedLevel, getMaterialList]);

    return (
        <aside className="w-[320px] bg-[#fdfdfd] border-r flex flex-col h-full overflow-hidden min-h-0">
            <div className="p-4 border-b space-y-3">
                <div>
                    <h2 className="font-semibold text-gray-900">{selectedLevel} 等级能力测试</h2>
                    <p className="text-xs text-muted-foreground mt-1">共 {materialList.total} 道测试题</p>
                </div>
            </div>

            <ScrollArea className="flex-1 h-full">
                <div className="flex flex-col gap-2 p-3">
                    {isLoadingList ? (
                        <div className="py-8 text-center text-xs text-muted-foreground">加载中...</div>
                    ) : materialList.list.length > 0 ? (
                        materialList.list.map((item) => (
                            <div
                                key={item.id}
                                onClick={() => setSelectedMaterial(item)}
                                className={cn(
                                    "rounded-xl p-3 cursor-pointer flex items-start gap-3 group border transition-all duration-200",
                                    selectedMaterial?.id === item.id
                                        ? "bg-green-50 border-green-200 shadow-sm"
                                        : "bg-white border-transparent hover:bg-gray-50 hover:border-gray-100"
                                )}
                            >
                                <div className={cn(
                                    "mt-1 p-1.5 rounded-full",
                                    selectedMaterial?.id === item.id ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400 group-hover:text-green-500 group-hover:bg-green-50 transition-colors"
                                )}>
                                    <Pencil className="h-4 w-4" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className={cn(
                                        "text-sm font-medium leading-snug mb-1",
                                        selectedMaterial?.id === item.id ? "text-green-900" : "text-gray-900"
                                    )}>
                                        {item.japaneseText}
                                    </h4>
                                    <p className="text-xs text-muted-foreground line-clamp-2">
                                        {item.chineseTranslation || "暂无翻译"}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="py-20 text-center flex flex-col items-center text-muted-foreground">
                            <span className="text-sm">暂无跟写素材</span>
                        </div>
                    )}
                </div>
            </ScrollArea>
        </aside>
    );
}
