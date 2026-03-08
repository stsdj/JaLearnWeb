import { useEffect, useState, useMemo, useCallback } from "react";
import { useShadowStore } from "~/store/shadowStore";
import { useStudyCatalogStore } from "~/store/studyCatalog";
import { useShallow } from "zustand/react/shallow";
import { TestQuestionItem } from "./test-question-item";
import { ClipboardCheck, ChevronLeft, ChevronRight, ArrowLeft, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ShadowWrite } from "~/types/models";

/**
 * 试卷列表组件
 * 展示一系列测试题目，并统计总分
 */
export function ShadowingList() {
    const {
        materialList,
        getMaterialList,
        getBestPracticeRecords,
        bestPracticeRecords,
    } = useShadowStore(
        useShallow((state) => ({
            materialList: state.materialList,
            getMaterialList: state.getMaterialList,
            getBestPracticeRecords: state.getBestPracticeRecords,
            bestPracticeRecords: state.bestPracticeRecords,
        }))
    );

    const { selectedLevel } = useStudyCatalogStore(
        useShallow((state) => ({
            selectedLevel: state.selectedLevel,
        }))
    );

    const [isLoading, setIsLoading] = useState(false);
    // 记录每道题的分数: { materialId: score }
    const [scores, setScores] = useState<Record<number, number>>({});
    // 当前页题目列表（用于 0基础 按钮分页）
    const [currentPageItems, setCurrentPageItems] = useState<ShadowWrite[]>([]);
    // 已掌握（做对过）的题目数量
    const [masteredCount, setMasteredCount] = useState(0);
    // 当前页码
    const [page, setPage] = useState(1);
    // 总页数
    const [totalPages, setTotalPages] = useState(1);
    // 总题目数（用于 0基础 模式显示全部题目数）
    const [totalItemsCount, setTotalItemsCount] = useState(0);
    // 每页大小
    const PAGE_SIZE = 20;
    // 每套试卷题目数
    const PAPER_SIZE = 5;
    // 当前选中的试卷索引（null 表示在试卷列表页）
    const [selectedPaperIndex, setSelectedPaperIndex] = useState<number | null>(null);
    //  判断试卷是否满分

    // 判断是否为 50音测试模式（0基础）
    const isKanaMode = selectedLevel === "0基础";

    /**
     * 获取试题数据的异步函数（用于 0基础 模式按钮分页）
     * @param pageNum 页码
     */
    const fetchQuestions = useCallback(async (pageNum: number) => {
        try {
            setIsLoading(true);
            await getMaterialList({
                pageNum: pageNum,
                pageSize: PAGE_SIZE,
                source: "system",
                shadowingMaterialType: selectedLevel ?? ""
            });

            // 获取最新 store 数据
            const currentList = useShadowStore.getState().materialList;

            // 设置当前页数据
            setCurrentPageItems(currentList.list);

            // 计算总页数和总题目数
            const total = currentList.total || 0;
            setTotalItemsCount(total);
            setTotalPages(Math.ceil(total / PAGE_SIZE) || 1);

            // 获取成绩记录
            if (currentList.list.length > 0) {
                const materialIds = currentList.list.map(item => item.id);
                const records = await getBestPracticeRecords(materialIds);
                // 统计当前页已掌握的题目数量
                const mastered = currentList.list.filter(q => records[q.id] === 100).length;
                setMasteredCount(mastered);
            }
        } catch (error) {
            console.error("无法加载试题", error);
        } finally {
            setIsLoading(false);
        }
    }, [getMaterialList, getBestPracticeRecords, selectedLevel]);

    // 上一页
    const handlePrevPage = useCallback(() => {
        if (page > 1) {
            setPage(prev => prev - 1);
        }
    }, [page]);

    // 下一页
    const handleNextPage = useCallback(() => {
        if (page < totalPages) {
            setPage(prev => prev + 1);
        }
    }, [page, totalPages]);

    // 当 selectedLevel 变化时，重置列表并重新加载
    useEffect(() => {
        // 重置状态
        setCurrentPageItems([]);
        setPage(1);
        setTotalPages(1);
        setTotalItemsCount(0);
        setScores({});
        setMasteredCount(0);
        setSelectedPaperIndex(null);

        // 只有当 selectedLevel 有值时才加载数据
        if (selectedLevel) {
            if (isKanaMode) {
                // 0基础模式：使用按钮分页加载
                fetchQuestions(1);
            } else {
                // 其他模式：一次性加载全部题目
                const fetchList = async () => {
                    setIsLoading(true);
                    try {
                        await getMaterialList({
                            pageNum: 1,
                            pageSize: 50,
                            source: "system",
                            shadowingMaterialType: selectedLevel
                        });
                        // 获取最新 store 数据并查询成绩记录
                        const currentList = useShadowStore.getState().materialList;
                        if (currentList.list.length > 0) {
                            const materialIds = currentList.list.map(item => item.id);
                            const records = await getBestPracticeRecords(materialIds);
                            const mastered = currentList.list.filter(q => records[q.id] === 100).length;
                            setMasteredCount(mastered);
                        }
                    } catch (error) {
                        console.error("无法加载试题", error);
                    } finally {
                        setIsLoading(false);
                    }
                };
                fetchList();
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedLevel]);

    // 监听页码变化加载对应页（仅 0基础 模式）
    useEffect(() => {
        if (isKanaMode && selectedLevel) {
            fetchQuestions(page);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page]);

    // 获取当前显示的题目列表
    const displayQuestions = isKanaMode ? currentPageItems : materialList.list;

    // 将非 0基础 模式的题目按 PAPER_SIZE 拆分成多套试卷
    const papers = useMemo(() => {
        if (isKanaMode || displayQuestions.length === 0) return [];
        const result: ShadowWrite[][] = [];
        for (let i = 0; i < displayQuestions.length; i += PAPER_SIZE) {
            result.push(displayQuestions.slice(i, i + PAPER_SIZE));
        }
        return result;
    }, [displayQuestions, isKanaMode]);

    // 计算哪些试卷已满分（派生状态，不要在 render 中 setState）
    const fullScorePaperIndices = useMemo(() => {
        const indices = new Set<number>()
        papers.forEach((paper, idx) => {
            const paperMastered = paper.filter(q => bestPracticeRecords[q.id] === 100).length;
            const score = paperMastered * 20
            if (score === 80) {
                indices.add(idx)
            }
        })
        return indices
    }, [papers, bestPracticeRecords])

    // 当前试卷内的题目
    const currentPaperQuestions = useMemo(() => {
        return selectedPaperIndex !== null ? (papers[selectedPaperIndex] ?? []) : [];
    }, [selectedPaperIndex, papers]);

    // 计算统计数据
    const stats = useMemo(() => {
        if (isKanaMode) {
            const scoresValues = Object.values(scores);
            const answeredItems = scoresValues.length;
            const correctItems = scoresValues.filter(s => s === 100).length;
            return {
                totalItems: totalItemsCount,
                answeredItems,
                correctItems,
                incorrectItems: answeredItems - correctItems
            };
        }
        // 非 0基础 模式：如果选中了某套试卷则只统计该试卷
        const scopeQuestions = selectedPaperIndex !== null ? currentPaperQuestions : displayQuestions;
        const scopeIds = new Set(scopeQuestions.map(q => q.id));
        const scopeScores = Object.entries(scores).filter(([id]) => scopeIds.has(Number(id))).map(([, s]) => s);
        const answeredItems = scopeScores.length;
        const correctItems = scopeScores.filter(s => s === 100).length;
        return {
            totalItems: scopeQuestions.length,
            answeredItems,
            correctItems,
            incorrectItems: answeredItems - correctItems
        };
    }, [displayQuestions, scores, isKanaMode, totalItemsCount, selectedPaperIndex, currentPaperQuestions]);

    const handleScoreUpdate = (id: number, score: number) => {
        setScores(prev => ({
            ...prev,
            [id]: score
        }));
    };

    return (
        <div className="flex flex-col h-full w-full bg-gray-50/50">
            {/* 试卷头部信息栏 */}
            <div className="bg-white border-b sticky top-0 z-10 shadow-sm px-6 py-4 flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <ClipboardCheck className="h-6 w-6 text-blue-600" />
                        {selectedLevel} 水平小测{selectedPaperIndex !== null && !isKanaMode ? ` - 试卷 ${selectedPaperIndex + 1}` : ''}
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        共 {stats.totalItems} 道题
                        {masteredCount > 0 && (
                            <span className="ml-2 text-green-600">
                                （已掌握 {masteredCount} 道）
                            </span>
                        )}
                    </p>
                </div>

                <div className="flex items-center gap-8">
                    <div className="text-right">
                        <p className="text-xs text-muted-foreground">已答题</p>
                        <p className="text-xl font-bold font-mono text-gray-700">{stats.answeredItems} <span className="text-gray-400 text-sm">/ {stats.totalItems}</span></p>
                    </div>

                    <div className="text-right">
                        <p className="text-xs text-muted-foreground flex items-center justify-end gap-1 text-green-600">
                            正确
                        </p>
                        <p className="text-2xl font-black font-mono text-green-600">
                            {stats.correctItems}
                        </p>
                    </div>

                    <div className="text-right">
                        <p className="text-xs text-muted-foreground flex items-center justify-end gap-1 text-red-500">
                            错误
                        </p>
                        <p className="text-2xl font-black font-mono text-red-500">{stats.incorrectItems}</p>
                    </div>
                </div>
            </div>

            {/* 试卷内容滚动区 */}
            <div className="flex-1 w-full overflow-y-auto">
                <div className="max-w-4xl mx-auto py-8 px-4">
                    {isLoading ? (
                        <div className="text-center py-20 text-muted-foreground">正在分发试卷...</div>
                    ) : isKanaMode ? (
                        /* ==== 0基础 模式：原有网格展示 ==== */
                        currentPageItems.length > 0 ? (
                            <div className="grid grid-cols-3 gap-4">
                                {currentPageItems.map((item, index) => (
                                    <div key={item.id}>
                                        <TestQuestionItem
                                            index={(page - 1) * PAGE_SIZE + index + 1}
                                            material={item}
                                            isMastered={bestPracticeRecords[item.id] === 100}
                                            onScoreUpdate={handleScoreUpdate}
                                            isCompact
                                        />
                                    </div>
                                ))}

                                {/* 分页按钮 */}
                                <div className="col-span-3 flex items-center justify-center gap-4 py-6">
                                    <Button
                                        variant="outline"
                                        onClick={handlePrevPage}
                                        disabled={page <= 1 || isLoading}
                                        className="flex items-center gap-1"
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                        上一页
                                    </Button>
                                    <span className="text-sm text-muted-foreground">
                                        第 {page} 页 / 共 {totalPages} 页
                                    </span>
                                    <Button
                                        variant="outline"
                                        onClick={handleNextPage}
                                        disabled={page >= totalPages || isLoading}
                                        className="flex items-center gap-1"
                                    >
                                        下一页
                                        <ChevronRight className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-20 text-muted-foreground">暂无该等级的测试题目。</div>
                        )
                    ) : selectedPaperIndex === null ? (
                        /* ==== 非 0基础 模式：试卷列表视图 ==== */
                        papers.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {papers.map((paper, idx) => {
                                    const paperMastered = paper.filter(q => bestPracticeRecords[q.id] === 100).length;
                                    const score = paperMastered * 20;
                                    const paperIds = new Set(paper.map(q => q.id));
                                    const paperAnswered = Object.keys(scores).filter(id => paperIds.has(Number(id))).length;
                                    const paperCorrect = Object.entries(scores).filter(([id, s]) => paperIds.has(Number(id)) && s === 100).length;
                                    return (
                                        <div
                                            key={paper[0]?.id ?? idx}
                                            onClick={() => setSelectedPaperIndex(idx)}
                                            className="cursor-pointer group bg-white rounded-2xl border-2 border-gray-100 hover:border-blue-400 hover:shadow-lg transition-all p-6 flex flex-col gap-4"
                                        >
                                            {/* 试卷图标与编号 */}
                                            <div className="flex items-center gap-3">
                                                <div className="h-12 w-12 rounded-xl bg-blue-50 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                                                    <FileText className="h-6 w-6 text-blue-600" />
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-bold text-gray-900">试卷 {idx + 1}</h3>
                                                    <p className="text-sm text-muted-foreground">{paper.length} 道题</p>
                                                </div>
                                            </div>

                                            {/* 统计信息 */}
                                            <div className="flex items-center gap-4 text-sm">
                                                {fullScorePaperIndices.has(idx) ? (
                                                    <span className="text-red-500 font-medium">恭喜满分！</span>
                                                ) : (
                                                    <span className="text-red-500 font-medium">已得 {score}分</span>
                                                )}
                                                {paperAnswered > 0 && (
                                                    <span className="text-blue-600 font-medium">已答 {paperAnswered}/{paper.length}</span>
                                                )}
                                                {paperCorrect > 0 && (
                                                    <span className="text-emerald-600 font-medium">正确 {paperCorrect}</span>
                                                )}
                                            </div>

                                            {/* 进度条 */}
                                            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-blue-500 rounded-full transition-all"
                                                    style={{ width: `${(paperAnswered / paper.length) * 100}%` }}
                                                />
                                            </div>

                                            <p className="text-xs text-muted-foreground group-hover:text-blue-600 transition-colors">
                                                点击开始答题 →
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="text-center py-20 text-muted-foreground">暂无该等级的测试题目。</div>
                        )
                    ) : (
                        /* ==== 非 0基础 模式：答题视图（某套试卷内） ==== */
                        <div className="space-y-6">
                            {/* 返回按钮 */}
                            <Button
                                variant="ghost"
                                onClick={() => setSelectedPaperIndex(null)}
                                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 -ml-2"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                返回试卷列表
                            </Button>

                            <div className="space-y-8">
                                {currentPaperQuestions.map((item, index) => (
                                    <div key={item.id}>
                                        <TestQuestionItem
                                            index={index + 1}
                                            material={item}
                                            isMastered={bestPracticeRecords[item.id] === 100}
                                            onScoreUpdate={handleScoreUpdate}
                                        />
                                    </div>
                                ))}

                                {/* 试卷底部 */}
                                <div className="text-center py-10">
                                    <p className="text-muted-foreground text-sm">
                                        {stats.answeredItems === stats.totalItems
                                            ? "🎉 恭喜！您已完成本套试卷的所有题目。"
                                            : "继续加油，完成所有题目吧！"
                                        }
                                    </p>
                                    <Button
                                        variant="outline"
                                        onClick={() => setSelectedPaperIndex(null)}
                                        className="mt-4"
                                    >
                                        <ArrowLeft className="h-4 w-4 mr-2" />
                                        返回试卷列表
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
