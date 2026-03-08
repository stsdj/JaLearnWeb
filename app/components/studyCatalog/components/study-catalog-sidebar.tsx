import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { useStudyCatalogStore } from "~/store/studyCatalog";
import { useShallow } from "zustand/shallow";
import { ChevronRight } from "lucide-react";
import { useUnmount } from 'ahooks';
import { useLoginStore } from "@/store/useLoginStore";
import React, { useEffect, useState } from "react";
import { SelectLevel } from "@/components/selectLevel/components/SelectLevel";
const levels = ["0基础", "N4N5", "N3", "N2", "N1"];

const LEVEL_INFOS = {
    "0基础": {
        title: "🔰 0 基础：完全入门",
        difficulty: "难度：★☆☆☆☆（初学者阶段）",
        desc: "这是你刚踏入日语世界的阶段，一切都会从零开始。",
        sections: [
            {
                title: "你会学习：",
                items: [
                    "五十音（平假名、片假名）",
                    // "最基础的词汇： 人、物品、数字、日常动词",
                    // "最简单的语法： は・が、です／ます、基本动词变化（ます形）"
                ]
            },
            {
                title: "能力表现：",
                items: [
                    "能读音，但读得慢",
                    "能做简单自我介绍",
                    "能说一些“天气、喜欢的东西、吃什么”之类的句子",
                    "需要依赖罗马音、需要反复记忆"
                ]
            }
        ],
        footer: "这阶段主要是积累与熟悉语言节奏，对你最重要的是“不急不躁，坚持就好”。"
    },
    "N4N5": {
        title: "🌱 N4·N5：基础运用",
        difficulty: "难度：★★☆☆☆（日常基础会话）",
        desc: "这是真正开始“学习日语”的阶段，也是大多数人坚持不下去的阶段，因为需要记忆的东西会快速变多。",
        sections: [
            {
                title: "学习重点：",
                items: [
                    "基本语法几乎全覆盖：〜て形、〜ない、〜た、可能形、意向形、基本助词（に・で・へ・を等）",
                    "基础词汇 1000–1500",
                    "入门汉字（约150–200）"
                ]
            },
            {
                title: "能力表现：",
                items: [
                    "能处理生活中最基本的沟通",
                    "能读懂简单说明、海报、菜单",
                    "能写简短的留言、问句",
                    "动词变形会变成“拦路虎”，但熟练后就会顺畅"
                ]
            }
        ],
        footer: "这是一个“搭积木”阶段，只要语法基础打好，后面会轻松很多。"
    },
    "N3": {
        title: "🌿 N3：由基础向中级过渡",
        difficulty: "难度：★★★☆☆（过渡期最痛苦）",
        desc: "N3 是一个分水岭。你会从“我好像能说一些东西”，变成“我怎么又听不懂了？”",
        sections: [
            {
                title: "学习重点：",
                items: [
                    "语法量激增： ～ようにする、～てしまう、～らしい、～そうだ 等大量表达",
                    "词汇到达 3000–4000",
                    "汉字量到达 600 左右"
                ]
            },
            {
                title: "能力表现：",
                items: [
                    "能看懂日语网站的简单文章",
                    "能理解大部分简单的日常对话",
                    "听力难度明显提升（语速+生活常用词）",
                    "会感觉“懂一点又不太懂”"
                ]
            }
        ],
        footer: "N3 的感受是：不是难，而是信息量突然变大。只要跨过去，日语世界会突然清晰许多。"
    },
    "N2": {
        title: "🍁 N2：正式迈入“可在日本生活·工作的水平”",
        difficulty: "难度：★★★★☆（实用能力大幅提升）",
        desc: "N2 是大部分满足涵盖多场景对话的水平，也是难度上真正开始“像一门语言”的地方。",
        sections: [
            {
                title: "学习重点：",
                items: [
                    "大量高阶语法： ～に伴って、～につれて、～ものなら、～に違いない",
                    "词汇 6000+",
                    "汉字 1000+"
                ]
            },
            {
                title: "能力表现：",
                items: [
                    "能理解新闻、职场说明文件、邮件",
                    "能在生活中与日本人顺畅沟通",
                    "听力难度接近自然语速",
                    "能读懂大部分应用文、说明书、广告文案"
                ]
            }
        ],
        footer: "这是一个从“学生日语”向“真实日语”跨越的阶段。N2 的难不是语法，而是词汇密度和语境理解。"
    },
    "N1": {
        title: "🏯 N1：高级·抽象·文学表达，语言的巅峰",
        difficulty: "难度：★★★★★（非常困难）",
        desc: "N1 不只是“难”，而是非常难。但它难的不是语法，而是深度阅读与抽象表达能力。",
        sections: [
            {
                title: "学习重点：",
                items: [
                    "高级语法： ～まい、～ものだ、～にして、～すら",
                    "高难度词汇 1万以上",
                    "大量抽象概念、书面语表达"
                ]
            },
            {
                title: "能力表现：",
                items: [
                    "能阅读报纸社论、专业文章、专栏",
                    "能听懂日本人自然交流、访谈、新闻节目",
                    "能准确表达自己复杂观点",
                    "能读懂文学作品、抽象例子"
                ]
            }
        ],
        footer: "N1 是一种 “母语者思维的接近”：不仅懂语言，还要懂文化、逻辑、隐含意图。达到 N1，你的日语已经属于“高可用度 + 高阅读能力”的水平。"
    }
};

export const StudyCatalogSidebar = React.memo(() => {
    const [open, setOpen] = useState(false);
    const { selectedLevel, setSelectedLevel } = useStudyCatalogStore(
        useShallow((state) => ({
            selectedLevel: state.selectedLevel,
            setSelectedLevel: state.setSelectedLevel,
        }))
    );
    const userLevel = useLoginStore((state) => state.user?.level);

    useEffect(() => {
        if (userLevel && levels.includes(userLevel)) {
            setSelectedLevel(userLevel);
        }
    }, [userLevel, setSelectedLevel]);

    useUnmount(() => {
        setSelectedLevel('0基础');
    });

    const displayedLevels = userLevel ? levels.filter(l => l === userLevel) : levels;
    return (
        <aside className="w-[240px] flex flex-col border-r bg-[#f5f5f7] h-full">
            <div className="p-4 border-b">
                <h2 className="text-lg font-semibold tracking-tight text-gray-900">日语学习
                    <Button onClick={
                        () => setOpen(true)
                    } className="ml-5" variant="outline">
                        切换日语水平
                    </Button></h2>
                <p className="text-xs text-muted-foreground mt-1">根据自身水平选择吧~</p>
            </div>
            <ScrollArea className="flex-1 py-2">
                <div className="space-y-1 px-2">
                    {displayedLevels.map((level) => (
                        <div key={level} className="flex flex-col gap-2">
                            <Button
                                variant="ghost"
                                size="sm"
                                className={cn(
                                    "w-full justify-between  font-normal hover:bg-blue-100 hover:text-blue-500 hover:shadow-sm transition-all",
                                    selectedLevel === level
                                        ? "text-black   shadow-sm font-medium "
                                        : "text-muted-foreground"
                                )}
                                onClick={() => setSelectedLevel(level)}
                            >
                                <span className="flex items-center gap-2">
                                    <span className={cn(
                                        "w-1.5 h-1.5 rounded-full transition-colors",
                                        selectedLevel === level ? "bg-primary" : "bg-transparent"
                                    )} />
                                    {level}
                                </span>
                                {selectedLevel === level && <ChevronRight className="h-3 w-3 opacity-50" />}
                            </Button>

                            {/* 仅在只显示单个等级时（即用户已选择等级）渲染详情 */}
                            {displayedLevels.length === 1 && LEVEL_INFOS[level as keyof typeof LEVEL_INFOS] && (
                                <div className="px-3 py-2 text-xs text-muted-foreground bg-white/50 rounded-lg border border-border/40 space-y-3 animate-in fade-in slide-in-from-top-1 duration-500">
                                    <div className="space-y-1">
                                        <h4 className="font-semibold text-foreground text-sm">{LEVEL_INFOS[level as keyof typeof LEVEL_INFOS].title}</h4>
                                        <p className="text-orange-500 font-medium">{LEVEL_INFOS[level as keyof typeof LEVEL_INFOS].difficulty}</p>
                                        <p className="leading-relaxed">{LEVEL_INFOS[level as keyof typeof LEVEL_INFOS].desc}</p>
                                    </div>

                                    {LEVEL_INFOS[level as keyof typeof LEVEL_INFOS].sections.map((section) => (
                                        <div key={section.title} className="space-y-1">
                                            <h5 className="font-medium text-foreground">{section.title}</h5>
                                            <ul className="list-disc list-inside space-y-0.5 pl-1 opacity-90">
                                                {section.items.map((item) => (
                                                    <li key={item}>{item}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}

                                    <div className="pt-2 border-t border-dashed border-border">
                                        <p className="text-foreground/80 font-medium italic">
                                            {LEVEL_INFOS[level as keyof typeof LEVEL_INFOS].footer}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}

                </div>
            </ScrollArea>
            <SelectLevel open={open} setOpen={setOpen} />
        </aside>
    );
});
