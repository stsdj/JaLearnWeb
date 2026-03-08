import { ScrollArea } from "~/components/ui/scroll-area";
import { Card } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "~/components/ui/tabs";
import { PlusCircle, Delete } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { useShadowStore } from "~/store/shadowStore";
import { useShallow } from 'zustand/react/shallow';
import { PracticeAdd } from "./PracticeAdd";
export function PlayListPanel() {
    const { materialList, getMaterialList, selectedMaterial, setSelectedMaterial, deleteMaterial } = useShadowStore(
        useShallow((state) => ({
            materialList: state.materialList,
            getMaterialList: state.getMaterialList,
            selectedMaterial: state.selectedMaterial,
            setSelectedMaterial: state.setSelectedMaterial,
            deleteMaterial: state.deleteMaterial,
        }))
    );
    const [source, setSource] = useState<string>("system");
    const [isAddOpen, setIsAddOpen] = useState(false);

    // 使用 ref 跟踪当前期望的 source，用于解决竞态条件
    const currentSourceRef = useRef(source);

    useEffect(() => {
        // 更新 ref 为当前 source
        currentSourceRef.current = source;

        // 标记请求是否已过期
        let isStale = false;

        const fetchData = async () => {
            await getMaterialList({                                 
                pageNum: 1,
                pageSize: 20,
                source: source === "system" ? "system" : "user",
                shadowingMaterialType: "跟写"
            });

            // 请求完成后，检查是否过期
            // 如果 source 已经变化，不设置选中项
            if (isStale !== true) {
                setSelectedMaterial(null);
            }
        };

        fetchData();

        // 清理函数：当 source 变化时，标记之前的请求为过期
        return () => {
            isStale = true;
        };
    }, [source, getMaterialList, setSelectedMaterial]);

    // 默认选中第一个，或者store中已选中的 item（必须在当前列表中）
    const selectedItem = selectedMaterial && materialList.list.some(item => item.id === selectedMaterial.id)
        ? selectedMaterial
        : materialList.list[0] ?? null;
    const otherItems = materialList.list.filter(item => item.id !== selectedItem?.id);

    // 当 materialList 加载完成时，自动选中第一个
    // 只有当 materialList 的 source 与当前选中的 source 匹配时才更新
    useEffect(() => {
        if (materialList.list.length > 0 && !selectedMaterial) {
            setSelectedMaterial(materialList.list[0]);
        } else if (materialList.list.length === 0) {
            setSelectedMaterial(null);
        }
    }, [materialList.list, selectedMaterial, setSelectedMaterial]);

    return (
        <aside className="w-full md:w-[420px] shrink-0 flex flex-col gap-6 p-6 border-r border-border bg-sidebar/30 overflow-hidden">
            <div className="flex items-center justify-between shrink-0">
                <h3 className="text-lg font-bold text-foreground">播放列表</h3>
            </div>
            <Button onClick={() => setIsAddOpen(true)} variant="outline" className="w-full gap-2 py-6 border-2 border-dashed border-border text-muted-foreground font-bold hover:text-primary hover:border-primary/30 shrink-0">
                <PlusCircle className="w-5 h-5" />
                添加新素材
            </Button>
            <Tabs value={source} onValueChange={setSource} className="shrink-0">
                <TabsList className="w-full">
                    <TabsTrigger value="system" className="flex-1">系统</TabsTrigger>
                    <TabsTrigger value="user" className="flex-1">自创</TabsTrigger>
                </TabsList>
            </Tabs>

            <ScrollArea className="flex-1 -mr-4 pr-4 shadow-scroll">
                <div className="flex flex-col gap-4 pb-4 mt-1">
                    {/* 正在播放项 */}
                    {selectedItem && (
                        <div className="relative group cursor-pointer">
                            <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-1.5 h-12 bg-primary rounded-r-full shadow-[0_0_10px_oklch(var(--primary))]"></div>
                            <Card className="flex flex-col gap-3 p-5 rounded-2xl border-2 border-primary shadow-lg shadow-primary/10 transition-transform hover:-translate-y-1 relative overflow-hidden">
                                <div className="flex justify-between items-start z-10">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-extrabold tracking-wider uppercase text-primary mb-1">正在播放</span>
                                        <h4 className="font-bold text-lg text-foreground leading-tight">{selectedItem.japaneseText}</h4>
                                    </div>
                                    {source === "user" && (
                                        <Delete className="w-8 h-8 text-muted-foreground/20 group-hover:text-primary/80 transition-colors" onClick={() => deleteMaterial(selectedItem.id)} />
                                    )}
                                </div>
                                {/* <div className="w-full bg-muted rounded-full h-2 mt-2 z-10">
                                    <Progress value={45} className="h-2" />
                                </div> */}
                            </Card>
                        </div>
                    )}

                    {/* 待播列表项 */}
                    {otherItems.map((item) => (
                        <Card
                            key={item.id}
                            onClick={() => setSelectedMaterial(item)}
                            className="flex flex-col gap-3 p-4 rounded-2xl border border-border hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group"
                        >
                            <div className="flex justify-between items-start">
                                <div className="flex flex-col">
                                    <h4 className="font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                                        {item.japaneseText}
                                    </h4>
                                </div>
                                {source === "user" && (
                                    <Delete className="w-8 h-8 text-muted-foreground/20 group-hover:text-primary/80 transition-colors" onClick={() => deleteMaterial(item.id)} />
                                )}
                            </div>
                        </Card>
                    ))}
                </div>
            </ScrollArea>

            <PracticeAdd
                open={isAddOpen}
                onOpenChange={setIsAddOpen}
                onSuccess={() => setSource("user")}
            />
        </aside>
    );
}
