import { useState } from "react";
import { useShadowStore } from "~/store/shadowStore";
import { useShallow } from 'zustand/react/shallow';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, RotateCcw, XCircle, Star } from "lucide-react";
import type { ShadowWrite, ShadowPracticeAddResponse } from "~/types/models";

interface TestQuestionItemProps {
    index: number;
    material: ShadowWrite;
    isMastered: boolean; // 是否已掌握（之前做对过）
    isCompact?: boolean; // 是否为紧凑模式（50音测试）
    onScoreUpdate: (materialId: number, score: number) => void;
}

/**
 * 解析振假名格式
 * 将 <b>汉字[读音]</b> 转换为 <ruby> 标签
 */
function parseFurigana(text: string): React.ReactNode[] {
    const parts: React.ReactNode[] = [];
    const regex = /<b>([^[]+)\[([^\]]+)\]<\/b>|([^<]+)/g;
    let match;
    let key = 0;
    while ((match = regex.exec(text)) !== null) {
        if (match[1] && match[2]) {
            parts.push(
                <ruby key={key++} className="text-foreground">
                    {match[1]}<rt>{match[2]}</rt>
                </ruby>
            );
        } else if (match[3]) {
            parts.push(<span key={key++}>{match[3]}</span>);
        }
    }
    return parts;
}

/**
 * 单个测试题目组件
 */
export function TestQuestionItem({ index, material, isMastered, isCompact = false, onScoreUpdate }: TestQuestionItemProps) {
    const [inputValue, setInputValue] = useState("");
    const [result, setResult] = useState<ShadowPracticeAddResponse | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // 只从 store 获取 submitPractice 动作
    const { submitPractice } = useShadowStore(
        useShallow((state) => ({
            submitPractice: state.submitPractice,
        }))
    );
    const handleSubmit = async () => {
        if (!inputValue.trim()) return;

        setIsSubmitting(true);
        try {
            // 默认时长设为 0，因为在试卷模式下不强制计时
            const requestData = {
                materialId: material.id,
                userText: inputValue,
                durationSeconds: 0,
            };

            // 调用 store 方法提交，利用返回值更新局部状态
            const response = await submitPractice(requestData);
            setResult(response);
            onScoreUpdate(material.id, response.score);

        } catch (err) {
            console.error('提交失败:', err);
        } finally {
            setIsSubmitting(false);
        }
    };

    // 重置题目
    const handleReset = () => {
        setResult(null);
        setInputValue("");
        onScoreUpdate(material.id, 0); // 重置分数为 0
    };

    // 紧凑模式 - 用于 50 音测试
    if (isCompact) {
        return (
            <Card className={`p-4 shadow-sm hover:shadow-md transition-all bg-white ${result ? (result.score === 100 ? 'border-green-300 bg-green-50/30' : 'border-red-300 bg-red-50/30') : 'border-gray-200'}`}>
                {/* 掌握状态 + 序号 */}
                <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline" className="h-6 w-6 rounded-full flex items-center justify-center border-blue-200 text-blue-700 bg-blue-50 text-xs">
                        {index}
                    </Badge>
                    {isMastered ? (
                        <Star className="h-4 w-4 text-green-500 fill-green-500" />
                    ) : (
                        <div className="h-4 w-4" />
                    )}
                </div>

                {/* 题目 - 大字显示平假名/片假名 */}
                <div className="text-center mb-3">
                    <div className="text-3xl font-bold text-gray-800">
                        {material.chineseTranslation}
                    </div>
                </div>

                {/* 作答区 */}
                {!result ? (
                    <div className="space-y-2">
                        <input
                            type="text"
                            className="w-full p-2 text-center text-xl rounded-lg border-2 border-gray-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all"
                            placeholder="输入答案"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                        />
                        <Button
                            onClick={handleSubmit}
                            disabled={!inputValue.trim() || isSubmitting}
                            size="sm"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                        >
                            {isSubmitting ? "..." : "确认"}
                        </Button>
                    </div>
                ) : (
                    /* 结果反馈 */
                    <div className="text-center space-y-2">
                        <div className={`flex items-center justify-center gap-2 ${result.score === 100 ? 'text-green-600' : 'text-red-600'}`}>
                            {result.score === 100 ? (
                                <CheckCircle className="h-5 w-5" />
                            ) : (
                                <XCircle className="h-5 w-5" />
                            )}
                            <span className="font-medium">{result.score === 100 ? '正确' : '错误'}</span>
                        </div>

                        {result.score !== 100 && (
                            <div className="space-y-1">
                                <p className="text-xs text-muted-foreground">你的答案：<span className="text-red-500">{inputValue}</span></p>
                                <p className="text-xs text-muted-foreground">正确答案：<span className="text-green-600 font-medium">{material.japaneseText}</span></p>
                            </div>
                        )}

                        <Button variant="ghost" size="sm" onClick={handleReset} className="text-xs">
                            <RotateCcw className="h-3 w-3 mr-1" />
                            重做
                        </Button>
                    </div>
                )}
            </Card>
        );
    }

    // 完整模式 - 用于其他级别
    return (
        <Card className="p-6 border-l-4 border-l-blue-500 shadow-sm hover:shadow-md transition-all bg-white mb-6">
            {/* 题目头部：序号与提示 */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <Badge variant="outline" className="h-8 w-8 rounded-full flex items-center justify-center border-blue-200 text-blue-700 bg-blue-50">
                        {index}
                    </Badge>
                    <div>
                        {/* <h3 className="font-bold text-gray-800 text-lg">
                            听写翻译题
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                            请听音频或根据中文提示，写出对应的日文句子。
                        </p> */}
                    </div>
                </div>
                {/* 掌握状态标签 */}
                {isMastered ? (
                    <Badge className="bg-green-100 text-green-700 border-green-200 hover:bg-green-100">
                        <Star className="h-3 w-3 mr-1 fill-green-500" />
                        已掌握
                    </Badge>
                ) : (
                    <Badge variant="outline" className="text-gray-400 border-gray-200">
                        未掌握
                    </Badge>
                )}
            </div>

            {/* 题目内容区 */}
            <div className="bg-gray-50 rounded-xl p-4 mb-4 space-y-4">
                {/* 中文提示 */}
                <div className="text-gray-900 font-medium text-lg border-l-2 border-blue-300 pl-3">
                    {material.chineseTranslation}
                </div>

                {/* 音频播放 */}
                {/* <Button
                    variant="secondary"
                    size="sm"
                    onClick={playAudio}
                    className="flex items-center gap-2 text-blue-600 bg-blue-100 hover:bg-blue-200"
                >
                    <Play className="h-4 w-4" />
                    播放音频提示
                </Button> */}
            </div>

            {/* 作答区 */}
            <div className="space-y-3">
                <textarea
                    className="w-full min-h-[100px] p-4 rounded-xl border-2 border-gray-100 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none resize-none transition-all text-lg"
                    placeholder="在此输入日文..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    disabled={!!result}
                />

                {!result ? (
                    <div className="flex justify-end">
                        <Button
                            onClick={handleSubmit}
                            disabled={!inputValue.trim() || isSubmitting}
                            className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20"
                        >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            {isSubmitting ? "提交中..." : "提交本题"}
                        </Button>
                    </div>
                ) : (
                    /* 结果反馈区 */
                    <div className="mt-4 border-t pt-4 animate-in fade-in slide-in-from-top-2">
                        <div className="flex items-start gap-4">
                            {/* 结果状态图标 */}
                            <div className={`flex items-center justify-center h-16 w-16 rounded-full border-4 ${result.score === 100 ? 'border-green-500 text-green-600 bg-green-50' : 'border-red-500 text-red-600 bg-red-50'} shrink-0`}>
                                {result.score === 100 ? (
                                    <CheckCircle className="h-8 w-8" />
                                ) : (
                                    <XCircle className="h-8 w-8" />
                                )}
                            </div>

                            <div className="flex-1 space-y-3">
                                {/* 差异对比 */}
                                <div>
                                    <p className="text-xs text-muted-foreground mb-1">您的作答核对：</p>
                                    <div className="text-base font-medium tracking-wide bg-gray-50 p-2 rounded">
                                        {result.diffResult.map((item, i) => (
                                            <span key={`${i}-${item.chr}`} className={item.status === 'incorrect' ? 'text-red-500 bg-red-100 px-0.5 rounded' : 'text-gray-700'}>
                                                {item.chr}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* 正确答案 */}
                                <div>
                                    <p className="text-xs text-muted-foreground mb-1">正确答案：</p>
                                    <div className="text-lg font-bold text-green-700">
                                        {material.japaneseFurigana ? parseFurigana(material.japaneseFurigana) : material.japaneseText}
                                    </div>
                                </div>
                            </div>

                            <Button variant="ghost" size="sm" onClick={handleReset} className="ml-2">
                                <RotateCcw className="h-4 w-4 mr-1" />
                                重做
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </Card>
    );
}
