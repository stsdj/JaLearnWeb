import { useState, useRef, useEffect } from "react";
import { useShadowStore } from "~/store/shadowStore";
import { useShallow } from 'zustand/react/shallow';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, CheckCircle, RotateCcw, Activity } from "lucide-react";

/**
 * 解析振假名格式
 * 将 <b>汉字[读音]</b> 转换为 <ruby> 标签
 */
function parseFurigana(text: string): React.ReactNode[] {
    const parts: React.ReactNode[] = [];
    // 匹配 <b>汉字[读音]</b> 或普通文字
    const regex = /<b>([^[]+)\[([^\]]+)\]<\/b>|([^<]+)/g;
    let match;
    let key = 0;
    while ((match = regex.exec(text)) !== null) {
        if (match[1] && match[2]) {
            // 带读音的汉字
            parts.push(
                <ruby key={key++} className="text-foreground">
                    {match[1]}<rt>{match[2]}</rt>
                </ruby>
            );
        } else if (match[3]) {
            // 普通文字
            parts.push(<span key={key++}>{match[3]}</span>);
        }
    }
    return parts;
}

/**
 * 跟写详情组件
 * 提供音频播放、计时、输入框和结果反馈功能
 */
export function ShadowingDetail() {
    const [inputValue, setInputValue] = useState("");
    const [isTimerRunning, setIsTimerRunning] = useState(false);
    const [elapsedSeconds, setElapsedSeconds] = useState(0);

    const {
        selectedMaterial,
        submitPractice,
        practiceResult,
        setPracticeResult
    } = useShadowStore(
        useShallow((state) => ({
            selectedMaterial: state.selectedMaterial,
            submitPractice: state.submitPractice,
            practiceResult: state.practiceResult,
            setPracticeResult: state.setPracticeResult,
        }))
    );

    const currentMaterial = selectedMaterial;
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const startTimeRef = useRef<number | null>(null);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // 停止计时器和音频
    const stopTimerAndAudio = () => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current = null;
        }
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        startTimeRef.current = null;
    };

    // 当素材变化时重置状态
    useEffect(() => {
        stopTimerAndAudio();
        setIsTimerRunning(false);
        setElapsedSeconds(0);
        setInputValue("");

        return () => {
            stopTimerAndAudio();
            setPracticeResult(); // 清除之前的练习结果
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentMaterial?.id]);

    // 播放音频并开始计时
    const playAudio = () => {
        if (!currentMaterial?.audioUrl) return;

        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current = null;
        }

        const audio = new Audio(currentMaterial.audioUrl);
        audioRef.current = audio;
        audio.play().catch(err => console.error('音频播放失败:', err));

        if (!isTimerRunning) {
            startTimeRef.current = Date.now();
            setIsTimerRunning(true);
            setElapsedSeconds(0);

            timerRef.current = setInterval(() => {
                if (startTimeRef.current) {
                    setElapsedSeconds(Math.floor((Date.now() - startTimeRef.current) / 1000));
                }
            }, 1000);
        }
    };

    // 提交练习结果
    const handleSubmit = async () => {
        if (!currentMaterial || !inputValue.trim()) return;

        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        setIsTimerRunning(false);

        const durationSeconds = startTimeRef.current
            ? Math.floor((Date.now() - startTimeRef.current) / 1000)
            : 0;

        const requestData = {
            materialId: currentMaterial.id,
            userText: inputValue,
            durationSeconds,
        };

        try {
            await submitPractice(requestData);
            setInputValue("");
            startTimeRef.current = null;
            setElapsedSeconds(0);
        } catch (err) {
            console.error('提交失败:', err);
        }
    };

    // 如果未选择素材，显示提示
    if (!currentMaterial) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <p>请从左侧选择一个跟写素材开始练习</p>
            </div>
        );
    }

    return (
        <ScrollArea className="h-full w-full bg-white">
            <div className="flex flex-col items-center p-8 max-w-4xl mx-auto min-h-full">

                {/* 标题 */}
                <div className="w-full text-center mb-10">
                    <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-2">Shadowing Practice</p>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight">
                        {/* 使用 parseFurigana 展示注音 */}
                        {currentMaterial.japaneseFurigana
                            ? parseFurigana(currentMaterial.japaneseFurigana)
                            : currentMaterial.japaneseText
                        }
                    </h2>
                    <p className="text-lg text-muted-foreground mt-4 font-normal">
                        {currentMaterial.chineseTranslation}
                    </p>
                </div>

                {/* 计时器提示 */}
                <div className="mb-8 h-8">
                    {!isTimerRunning ? (
                        <p className="text-sm text-muted-foreground font-medium animate-pulse">
                            点击下方播放按钮开始
                        </p>
                    ) : (
                        <div className="flex items-center gap-2 text-green-600">
                            <Activity className="w-4 h-4 animate-pulse" />
                            <span className="font-mono text-xl font-bold">{elapsedSeconds}s</span>
                        </div>
                    )}
                </div>

                {/* 交互区域 */}
                <div className="w-full max-w-2xl flex items-start gap-4 mb-10">
                    {/* 播放按钮 */}
                    <Button
                        onClick={playAudio}
                        className="h-16 w-16 rounded-full shrink-0 shadow-lg hover:scale-105 transition-transform bg-green-600 hover:bg-green-700"
                    >
                        <Play className="h-8 w-8 ml-1" />
                    </Button>

                    {/* 输入框 */}
                    <div className="flex-1 relative">
                        <textarea
                            className="w-full min-h-[120px] p-4 text-xl rounded-2xl border-2 border-gray-100 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 outline-none resize-none transition-all shadow-sm"
                            placeholder="在这里输入您听到的日语句子..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSubmit();
                                }
                            }}
                        />
                        <Button
                            onClick={handleSubmit}
                            size="icon"
                            disabled={!inputValue.trim()}
                            className="absolute right-4 bottom-4 h-10 w-10 rounded-xl bg-gray-900 hover:bg-gray-800 disabled:opacity-50 transition-all"
                        >
                            <CheckCircle className="h-5 w-5" />
                        </Button>
                    </div>
                </div>

                {/* 结果反馈 */}
                {practiceResult && (
                    <Card className="w-full max-w-2xl border-0 bg-green-50/50 p-6 rounded-3xl animate-in fade-in slide-in-from-bottom-4">
                        <div className="flex items-center gap-6">
                            {/* 分数 */}
                            <div className={`flex items-center justify-center h-20 w-20 rounded-full border-4 ${practiceResult.score >= 80 ? 'border-green-500 text-green-600' : 'border-orange-500 text-orange-600'} bg-white shadow-sm shrink-0`}>
                                <span className="text-2xl font-black">{practiceResult.score}</span>
                            </div>

                            <div className="flex-1 space-y-2">
                                <h4 className="font-bold text-gray-900 text-lg">
                                    {practiceResult.score >= 80 ? '太棒了！' : '继续加油！'}
                                </h4>
                                {/* 差异对比展示 */}
                                <div className="text-lg font-medium tracking-wide">
                                    {practiceResult.diffResult.map((item, index) => (
                                        <span
                                            key={index}
                                            className={item.status === 'incorrect' ? 'text-red-500 bg-red-50 px-0.5 rounded' : 'text-gray-700'}
                                        >
                                            {item.chr}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex gap-2 pt-1">
                                    <Badge variant="secondary" className="bg-white/80">
                                        用时 {practiceResult.time}s
                                    </Badge>
                                </div>
                            </div>

                            <Button onClick={() => setPracticeResult()} variant="ghost" size="icon" className="text-muted-foreground hover:text-gray-900">
                                <RotateCcw className="h-5 w-5" />
                            </Button>
                        </div>
                    </Card>
                )}

            </div>
        </ScrollArea>
    );
}
