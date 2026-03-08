
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { History, PenTool, AlertCircle, ThumbsUp } from 'lucide-react';

export interface GrammarResult {
    original: string;
    polished: string;
    errors: {
        id: number;
        type: string;
        suggestion: string;
        explanation: string;
    }[];
    overallExplanation: string;
}

interface ResultPanelProps {
    result: GrammarResult | null;
    isLoading: boolean;
}

const ResultPanel: React.FC<ResultPanelProps> = ({ result, isLoading }) => {
    if (isLoading) {
        return (
            <div className="right-panel">
                <div className="text-sm font-medium text-gray-500 mb-4 flex items-center gap-2">
                    <span className="animate-pulse">🔄</span> 分析中...
                </div>
                <div className="space-y-6 ">
                    {/* Skeleton for Original Text */}
                    <div className="space-y-2">
                        <Skeleton className="h-6 w-24 bg-gray-200" />
                        <Skeleton className="h-24 w-full rounded-xl bg-gray-200" />
                    </div>
                    {/* Skeleton for Polished Text */}
                    <div className="space-y-2">
                        <Skeleton className="h-6 w-24 bg-gray-200" />
                        <Skeleton className="h-24 w-full rounded-xl bg-gray-200" />
                    </div>
                    {/* Skeleton for Errors */}
                    <div className="space-y-2">
                        <Skeleton className="h-6 w-24 bg-gray-200" />
                        <Skeleton className="h-16 w-full rounded-xl bg-gray-200" />
                        <Skeleton className="h-16 w-full rounded-xl bg-gray-200" />
                    </div>
                </div>
            </div>
        );
    }

    if (!result) {
        return (
            <div className="right-panel items-center justify-center text-gray-400">
                <div className="text-center">
                    <div className="text-6xl mb-4">👋</div>
                    <p className="text-lg">在左侧输入日语，点击“开始分析”</p>
                </div>
            </div>
        );
    }

    return (
        <div className="right-panel">
            <div className="text-sm font-medium text-gray-500 mb-4">分析结果</div>
            <ScrollArea className="result-scroll-area">
                <div className="pr-4 pb-10">
                    {/* 1. Original Text */}
                    <div className="mb-6">
                        <div className="flex items-center gap-2 mb-2 text-sm font-semibold text-gray-600">
                            <History size={16} />
                            1. 原句
                        </div>
                        <Card className="result-card">
                            <CardContent className="result-card-content pt-6">
                                <div className="original-text">{result.original}</div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* 2. Polished Text */}
                    <div className="mb-6">
                        <div className="flex items-center gap-2 mb-2 text-sm font-semibold text-blue-600">
                            <PenTool size={16} />
                            2. 润色
                        </div>
                        <Card className="result-card ring-2 ring-blue-50 border-blue-100">
                            <CardContent className="result-card-content pt-6">
                                <div className="polished-text">{result.polished}</div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* 3. Errors */}
                    <div className="mb-6">
                        <div className="flex items-center gap-2 mb-2 text-sm font-semibold text-red-500">
                            <AlertCircle size={16} />
                            3. 错误点
                        </div>
                        {result.errors.length > 0 ? (
                            result.errors.map((error) => (
                                <div key={error.id} className="error-item">
                                    <div className="flex items-start gap-2 text-sm text-gray-700">
                                        <Badge variant="outline" className="bg-red-50 text-red-600 border-red-200 shrink-0 mt-0.5">
                                            {error.id}
                                        </Badge>
                                        <div>
                                            <span className="font-semibold text-gray-900">{error.type}</span>：
                                            {error.explanation.split(error.suggestion).map((part, index, arr) => (
                                                <React.Fragment key={index}>
                                                    {part}
                                                    {index < arr.length - 1 && (
                                                        <span className="error-suggestion">{error.suggestion}</span>
                                                    )}
                                                </React.Fragment>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-4 bg-green-50 text-green-700 rounded-lg text-sm border border-green-100">
                                🎉没有发现明显的语法错误。
                            </div>
                        )}
                    </div>

                    {/* 4. Evaluation */}
                    <div>
                        <div className="flex items-center gap-2 mb-2 text-sm font-semibold text-green-600">
                            <ThumbsUp size={16} />
                            4. 评价
                        </div>
                        <div className="evaluation-box">
                            <div className="evaluation-header">
                                <div className="evaluation-title">
                                    {/* {result.overallExplanation} */}
                                </div>
                                {/* Removed Score Badge as requested */}
                            </div>
                            <div className="text-sm text-gray-600 leading-relaxed">
                                {result.overallExplanation}
                            </div>
                        </div>
                    </div>
                </div>
            </ScrollArea>
        </div>
    );
};

export default ResultPanel;
