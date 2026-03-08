import { useNavigate } from "react-router";
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { useCardStore } from "~/store/cardStore";
import { useNoteStore } from "~/store/noteStore";
import { useCollectStore } from "~/store/collectStore";
import { useCategoryStore } from "~/store/categoryStore";
import { useShallow } from 'zustand/react/shallow';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { useState, useEffect } from "react";
import { Check, Folder, Volume2, Star, Copy, PencilLine } from "lucide-react";
import { cn } from "@/utils/cn";
import type { Category } from "~/types/models";
export function CardDetail() {
    const navigate = useNavigate();
    const { cardDetail, examples } = useCardStore(useShallow((state) => ({
        cardDetail: state.cardDetail,
        examples: state.examples,
    })));
    const { addNote } = useNoteStore(useShallow((state) => ({
        addNote: state.addNote,
    })));
    const { addWordFavorite, addExampleFavorite } = useCollectStore(useShallow((state) => ({
        addWordFavorite: state.addWordFavorite,
        addExampleFavorite: state.addExampleFavorite,
    })));
    const { categoryList, getCategories } = useCategoryStore(useShallow((state) => ({
        categoryList: state.categoryList,
        getCategories: state.getCategories,
    })));
    useEffect(() => {
        try {
            getCategories({ type: "" });
        } catch (error) {
            console.error("获取词库失败:", error);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    // 收藏目标状态：记录当前正在收藏的是单词还是例句
    const [collectTarget, setCollectTarget] = useState<{ type: 'word' | 'example', id: number } | null>(null);

    // 处理收藏确认
    const handleConfirmCollection = async (categoryId: number) => {
        if (!collectTarget) return;

        try {
            if (collectTarget.type === 'word') {
                await addWordFavorite({
                    categoryId,
                    cardId: collectTarget.id
                });
            } else {
                await addExampleFavorite({
                    categoryId,
                    exampleId: collectTarget.id
                });
            }
            // 成功后关闭弹窗
            setCollectTarget(null);
        } catch (error) {
            console.error("添加收藏失败:", error);
        }
    };
    const CreateNote = async () => {
        try {
            await addNote({
                cardId: cardDetail.card.id,
                content: '',
                title: `关于单词${cardDetail.card.japaneseContent}的笔记`,
            })
            useNoteStore.setState({ isNoteAddOpen: true });
            navigate('/note');
        } catch (error) {
            console.error('创建笔记失败:', error);
        }
    }
    const playAudio = (url: string) => {
        if (!url) return;
        const audio = new Audio(url);
        audio.play().catch(err => console.error("播放音频失败:", err));
    };
    return (
        <main className="detail-main-container">
            {cardDetail.card.id === 0 ? <div className="flex items-center justify-center h-full text-muted-foreground">
                请在左侧选择一个单词查看详情
            </div> : <ScrollArea className="flex-1 h-full">
                <div className="flex flex-col pb-12">
                    {/* 头部信息区域 */}
                    <div className="detail-header-sticky">
                        <div className="flex flex-col gap-6">
                            <div className="flex items-start justify-between">
                                <div>
                                    <div className="flex items-baseline gap-3">
                                        {/* 日语标题 */}
                                        <h1 className="detail-word-title">{cardDetail.card.japaneseContent}</h1>
                                        <span className="rounded-full border border-muted-foreground/30 text-muted-foreground px-2 py-0.5 text-sm font-medium">{cardDetail.card.pitchAccent}</span>
                                    </div>
                                    <div className="flex items-center gap-3 mt-2">
                                        {/* 罗马音 */}
                                        <span className="text-xl text-foreground font-medium">{cardDetail.card.reading}</span>
                                        <button
                                            onClick={() => playAudio(cardDetail.card.wordAudioUrl)}
                                            className="rounded-full p-1.5 text-accent hover:bg-accent/10 transition-colors"
                                        >
                                            <Volume2 className="size-6" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* 标签与操作栏 */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Badge variant="secondary" className="detail-tag-badge bg-orange-50 text-orange-600 hover:bg-orange-100 ring-orange-500/10 rounded-sm">{cardDetail.card.partOfSpeech}</Badge>
                                    <Badge variant="secondary" className="detail-tag-badge bg-gray-100 text-gray-600 hover:bg-gray-200 ring-gray-500/10 rounded-sm">{cardDetail.tags.join(', ')}</Badge>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-muted-foreground hover:text-primary"
                                        onClick={() => setCollectTarget({ type: 'word', id: cardDetail.card.id })}
                                    >
                                        <Star className="size-5" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary" onClick={CreateNote}>
                                        <PencilLine className="size-5" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                                        <Copy className="size-5" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 lg:px-12 flex flex-col gap-8">
                        {/* 释义 */}
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center gap-2">
                                <h2 className="text-sm font-medium text-muted-foreground">释义</h2>
                            </div>
                            <div className="detail-simple-definition">
                                <p className="text-lg text-foreground tracking-wide">{cardDetail.card.chineseDefinition}</p>
                            </div>
                        </div>

                        {/* 例句 */}
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-bold text-foreground">例句</h2>
                            </div>

                            <Accordion type="single" collapsible className="w-full flex flex-col gap-4" >
                                <AccordionItem value="item-1" className="detail-accordion-item">
                                    <AccordionTrigger className="detail-accordion-trigger">
                                        <div className="flex flex-col gap-6">
                                            <div className="detail-example-row group">
                                                {examples.length > 0 ? (
                                                    examples.map((item) => (
                                                        <div key={item.id} className="flex flex-col gap-1 w-full border-b border-border/50 pb-4 last:border-0 last:pb-0">
                                                            <div className="flex items-center justify-between gap-4">
                                                                <span
                                                                    className="mt-5 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        setCollectTarget({ type: 'example', id: item.id });
                                                                    }}
                                                                >
                                                                    <Star className="size-6" />
                                                                </span>
                                                                <div className="flex flex-col ruby text-base font-medium text-foreground font-jp">
                                                                    <rt className="text-[0.6em] text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.sentenceFurigana }}></rt>
                                                                    <span className="ruby">{item.sentenceText}</span>
                                                                </div>
                                                                <div className="flex items-center gap-2">

                                                                    <span
                                                                        className="text-primary opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            playAudio(item.audioUrl);
                                                                        }}
                                                                    >
                                                                        <Volume2 className="size-6" />
                                                                    </span>
                                                                </div>
                                                            </div>
                                                            <p className="ml-10 text-sm text-muted-foreground">{item.translation}</p>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <p className="text-sm text-muted-foreground">暂无例句</p>
                                                )}
                                            </div>
                                        </div>
                                    </AccordionTrigger>
                                </AccordionItem>
                            </Accordion>
                        </div>
                    </div>
                </div>
            </ScrollArea>}
            {/* 收藏选择弹窗 */}
            <CollectionWindow
                open={!!collectTarget}
                onOpenChange={(open) => !open && setCollectTarget(null)}
                categoryList={categoryList}
                onConfirm={handleConfirmCollection}
            />
        </main>
    );
}

interface CollectionWindowProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    categoryList: Category[];
    onConfirm: (categoryId: number) => void;
}

export function CollectionWindow({ open, onOpenChange, categoryList, onConfirm }: CollectionWindowProps) {
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const handleConfirm = () => {
        if (selectedId) {
            onConfirm(selectedId);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>选择收藏夹</DialogTitle>
                </DialogHeader>
                <ScrollArea className="h-[300px] pr-4">
                    <div className="space-y-2 p-1">
                        {categoryList.map((category) => (
                            <div
                                key={category.id}
                                onClick={() => setSelectedId(category.id!)}
                                className={cn(
                                    "flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all",
                                    selectedId === category.id
                                        ? "border-primary bg-primary/5 shadow-sm"
                                        : "border-border hover:bg-muted/50"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={cn(
                                        "p-2 rounded-full",
                                        selectedId === category.id ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                                    )}>
                                        <Folder className="w-4 h-4" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className={cn(
                                            "font-medium text-sm",
                                            selectedId === category.id ? "text-primary" : "text-foreground"
                                        )}>
                                            {category.categoryName}
                                        </span>
                                        <span className="text-xs text-muted-foreground">{category.categoryType}</span>
                                    </div>
                                </div>
                                {selectedId === category.id && (
                                    <Check className="w-4 h-4 text-primary" />
                                )}
                            </div>
                        ))}
                    </div>
                </ScrollArea>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>取消</Button>
                    <Button onClick={handleConfirm} disabled={!selectedId}>确认收藏</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}