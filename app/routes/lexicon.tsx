import { useEffect } from "react";
import { LexiconSidebar } from "@/components/lexicon/components/lexicon-sidebar";
import { LexiconDetail } from "@/components/lexicon/components/lexicon-detail";
import { CardDetail } from "@/components/search/components/card-detail";
import { LexiconEmptyState } from "@/components/lexicon/components/lexicon-empty-state";
import { useCategoryStore } from "~/store/categoryStore";
import { useCardStore } from "~/store/cardStore";
import { useShallow } from "zustand/react/shallow";
import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
    return [
        { title: "JaLearn - 个性化词库" },
        { name: "description", content: "管理并浏览你的个性化日语学习词库。" },
    ];
};

export default function LexiconPage() {
    // 订阅 categoriesId 状态，用于判断是否显示详情页
    const { categoriesId, resetSelection } = useCategoryStore(useShallow((state) => ({
        categoriesId: state.categoriesId,
        resetSelection: state.resetSelection,
    })));
    const { cardDetail, resetDetail } = useCardStore(useShallow((state) => ({
        cardDetail: state.cardDetail,
        resetDetail: state.resetDetail,
    })));

    // 页面卸载时重置选中状态
    useEffect(() => {
        return () => {
            resetSelection();
            resetDetail();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (
        <div className="flex h-[calc(100vh-theme(spacing.16)-theme(spacing.4))] -m-4 overflow-hidden bg-background">
            {/* 这里的 -m-4 是为了抵消 root.tsx 中给子组件添加的 p-4，实现全屏贴边效果 */}

            {/* 词库列表侧边栏 (由 mock 数据驱动) 或 详情页 
                当有选中的词库时，侧边栏区域替换为详情页组件
            */}
            {/* 第一栏：词库列表侧边栏 */}
            <div className="w-[280px] border-r border-border h-full flex flex-col shrink-0">
                <LexiconSidebar />
            </div>

            {/* 第二栏：词库内容详情 (选中词库后显示) */}
            {categoriesId && (
                <div className="w-[360px]  border-r border-border h-full flex flex-col transition-all duration-300 animate-in fade-in slide-in-from-left-4 shrink-0">
                    <LexiconDetail />
                </div>
            )}

            {/* 第三栏：详细查看区域 (单词详情) - 自动占满所有剩余空间 */}
            <main className="flex-1 min-w-0 bg-background/50 h-full">
                {/* 内部包装器，确保内容占满高度 */}
                <div className="flex flex-col h-full w-full">
                    {cardDetail.card.id !== 0 ? <CardDetail /> : <LexiconEmptyState />}
                </div>
            </main>
        </div>
    );
}