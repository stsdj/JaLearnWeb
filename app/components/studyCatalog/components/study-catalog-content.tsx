import { ScrollArea } from "@/components/ui/scroll-area";
import { useStudyCatalogStore } from "~/store/studyCatalog";
import { useCardStore } from "~/store/cardStore";
import { useShallow } from "zustand/shallow";
import { BookOpen, Video, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
// import { useNavigate } from "react-router" // 路由跳转暂时不再需要，因为直接在 Tab 内渲染
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { KanaChart } from "./kana-chart";
import { VocabListContainer } from "./vocab-list-container";
import { VideoList } from "./video-list";
import { ShadowingList } from "./shadowing-list";
// import { useUnmount } from 'ahooks'; // 不再需要
// 等级与标签名称的映射
const levelToTagName: Record<string, string> = {
    "N4N5": "N4N5",
    "N3": "N3高频",
    "N2": "N2高频",
    "N1": "N1高频",
};

export function StudyCatalogContent() {
    // const navigate = useNavigate();

    const { selectedLevel, setSelectedTagId } = useStudyCatalogStore(
        useShallow((state) => ({
            selectedLevel: state.selectedLevel,
            setSelectedTagId: state.setSelectedTagId,
        }))
    );
    const { tagList, getTagList } = useCardStore(
        useShallow((state) => ({
            tagList: state.tagList,
            getTagList: state.getTagList,
        }))
    );

    // 默认选中的 Tab：根据 selectedLevel 初始化
    // 因为父组件加了 key={selectedLevel}，所以每次切换 Level，这里都会重新初始化
    const [currentTab, setCurrentTab] = useState(selectedLevel === "0基础" ? "50yin" : "vocab");
    useEffect(() => {
        getTagList();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // 当 selectedLevel 改变或切换到 Vocab Tab 时，自动设置对应的 tagId
    useEffect(() => {
        if (currentTab === "vocab") {
            const tagName = levelToTagName[selectedLevel];
            const matchedTag = tagList?.find((tag) => tag.name === tagName);
            if (matchedTag?.id) {
                setSelectedTagId(matchedTag.id);
            }
        }
    }, [selectedLevel, currentTab, tagList, setSelectedTagId]);

    // 如果选中了"五十音图入门" (id === "1")，展示 KanaChart (保持原有逻辑)
    // 或者如果是 "0基础" 等级，我们可以直接展示 KanaChart 而不需要复杂的 Tab
    // if (selectedLevel === "0基础") {
    //     return (
    //         <ScrollArea className="flex-1 h-full bg-white">
    //             <div className="p-8 max-w-5xl mx-auto">
    //                 {/* 0基础直接展示五十音图，不需要返回按钮，因为它是左侧菜单的一个项 */}
    //                 <div className="mb-6 flex items-center justify-between">
    //                     <div>
    //                         <h1 className="text-3xl font-bold text-gray-900">五十音图</h1>
    //                         <p className="text-muted-foreground mt-2">日语入门基础</p>
    //                     </div>
    //                     <Badge variant="outline" className="px-4 py-1.5 text-sm font-medium border-primary/20 bg-primary/5 text-primary">
    //                         0基础
    //                     </Badge>
    //                 </div>
    //                 <KanaChart />
    //             </div>
    //         </ScrollArea>
    //     );
    // }

    return (
        <div className="flex-1 h-full flex flex-col bg-white overflow-hidden">
            <div className="px-8 pt-8 pb-4 border-b shrink-0 z-10 bg-white">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">{selectedLevel} 学习概览</h1>
                        <p className="text-muted-foreground mt-2 text-lg">
                            根据您的水平推荐的学习资源
                        </p>
                    </div>
                    <Badge variant="outline" className="px-4 py-1.5 text-sm font-medium border-primary/20 bg-primary/5 text-primary">
                        {selectedLevel}
                        <p>(测试全部通过后点击目录侧按钮切换等级吧~)</p>
                    </Badge>
                </div>

                <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
                    <TabsList className="grid w-full max-w-md grid-cols-3 h-11 bg-gray-100/50 p-1">
                        {
                            selectedLevel === "0基础" ? (
                                <TabsTrigger
                                    value="50yin"
                                    className="text-sm font-medium data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm transition-all"
                                >
                                    <BookOpen className="h-4 w-4 mr-2" />
                                    五十音图入门
                                </TabsTrigger>
                            ) : (
                                <TabsTrigger
                                    value="vocab"
                                    className="text-sm font-medium data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm transition-all"
                                >
                                    <BookOpen className="h-4 w-4 mr-2" />
                                    高频词汇
                                </TabsTrigger>
                            )
                        }
                        <TabsTrigger
                            value="course"
                            className="text-sm font-medium data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm transition-all"
                        >
                            <Video className="h-4 w-4 mr-2" />
                            听读视频
                        </TabsTrigger>
                        <TabsTrigger
                            value="grammar"
                            className="text-sm font-medium data-[state=active]:bg-white data-[state=active]:text-green-600 data-[state=active]:shadow-sm transition-all"
                        >
                            <FileText className="h-4 w-4 mr-2" />
                            水平测试
                        </TabsTrigger>
                    </TabsList>
                </Tabs>
            </div>

            {/* Tab 内容区域 - 需要填充剩余高度 */}
            <div className="flex-1 min-h-0 bg-gray-50/30">
                {currentTab === "50yin" && (
                    <ScrollArea className="flex-1 h-full bg-white">
                        <div className="p-8 max-w-5xl mx-auto">
                            {/* 0基础直接展示五十音图，不需要返回按钮，因为它是左侧菜单的一个项 */}
                            <div className="mb-6 flex items-center justify-between">
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900">五十音图</h1>
                                    <p className="text-muted-foreground mt-2">日语入门基础</p>
                                </div>
                                <Badge variant="outline" className="px-4 py-1.5 text-sm font-medium border-primary/20 bg-primary/5 text-primary">
                                    0基础
                                </Badge>
                            </div>
                            <KanaChart />
                        </div>
                    </ScrollArea>
                )}
                {currentTab === "vocab" && (
                    <div className="h-full w-full">
                        {/* VocabListContainer 内部已经包含了 Sidebar 和 Detail，是一个完整的布局组件 */}
                        <VocabListContainer />
                    </div>
                )}
                {currentTab === "course" && (
                    <div className="h-full w-full">
                        <VideoList />
                    </div>
                )}
                {currentTab === "grammar" && (
                    <div className="h-full w-full">
                        <ShadowingList />
                    </div>
                )}
            </div>
        </div>
    );
}
