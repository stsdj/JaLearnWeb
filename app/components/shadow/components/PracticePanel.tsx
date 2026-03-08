import { useState, useRef, useEffect } from "react";
import { Button } from "~/components/ui/button";
// import { Input } from "~/components/ui/input";
import { Card } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Play, CheckCircle, RotateCcw, Activity } from "lucide-react";
import { useShadowStore } from "~/store/shadowStore";
import { useShallow } from 'zustand/react/shallow';

// 解析 furigana 格式: <b>少々[しょうしょう]</b> -> <ruby>少々<rt>しょうしょう</rt></ruby>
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

export function PracticePanel() {
    const [inputValue, setInputValue] = useState("");
    const [isTimerRunning, setIsTimerRunning] = useState(false);
    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const { selectedMaterial, submitPractice, practiceResult, setPracticeResult } = useShadowStore(
        useShallow((state) => ({
            selectedMaterial: state.selectedMaterial,
            submitPractice: state.submitPractice,
            practiceResult: state.practiceResult,
            setPracticeResult: state.setPracticeResult,
        }))
    );

    // 使用 store 中的选中素材
    const currentMaterial = selectedMaterial;
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const startTimeRef = useRef<number | null>(null);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // 停止计时器和音频的辅助函数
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => {
        // 素材变化时重置
        stopTimerAndAudio();
        setIsTimerRunning(false);
        setElapsedSeconds(0);
        setInputValue("");

        return () => {
            stopTimerAndAudio();
            setPracticeResult();
        };
    }, [currentMaterial?.id]);

    // 播放音频并开始计时
    const playAudio = () => {
        if (!currentMaterial?.audioUrl) return;

        // 如果已有音频在播放，先停止
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current = null;
        }

        const audio = new Audio(currentMaterial.audioUrl);
        audioRef.current = audio;
        audio.play().catch(err => console.error('音频播放失败:', err));

        // 开始计时
        if (!isTimerRunning) {
            startTimeRef.current = Date.now();
            setIsTimerRunning(true);
            setElapsedSeconds(0);

            // 实时更新秒数显示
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

        // 停止计时
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        setIsTimerRunning(false);

        const durationSeconds = startTimeRef.current
            ? Math.floor((Date.now() - startTimeRef.current) / 1000)
            : 0;

        // 构建请求数据
        const requestData = {
            materialId: currentMaterial.id,
            userText: inputValue,
            durationSeconds,
        };

        try {
            await submitPractice(requestData);
            // 提交成功后清空输入
            setInputValue("");
            startTimeRef.current = null;
            setElapsedSeconds(0);
        } catch (err) {
            console.error('提交失败:', err);
        }
    };
    return (
        <section className="flex-1 relative flex flex-col bg-background h-full overflow-hidden">
            {/* 背景装饰 (Gradient) */}
            <div className="absolute top-0 right-0 w-1/2 h-full  from-primary/5 via-secondary/5 to-transparent pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-1/3 h-1/2  from-accent/5 to-transparent pointer-events-none"></div>

            {/* 头部标题区 */}
            <header className="flex items-center justify-between px-8 py-1 border-b border-border z-10 bg-background/80 backdrop-blur-sm sticky top-0 shrink-0">
                <div className="flex flex-col">
                    <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">正在进行</p>
                    <h2 className="text-2xl font-black text-foreground tracking-tight">
                        {currentMaterial?.japaneseText || "暂无素材"}
                    </h2>
                </div>
            </header>

            {/* 核心练习区 (Stage) */}
            <div className="flex-1 flex flex-col items-center justify-center p-8  w-full max-w-5xl mx-auto  z-10 no-scrollbar">
                <div className="w-full mb-2 flex flex-col items-center">

                    {/* 歌词/文本展示 (Karaoke Lyrics Display) */}
                    <div className="karaoke-text text-center font-japanese mb-8 select-none">
                        <p className="text-4xl md:text-5xl lg:text-7xl font-bold leading-relaxed text-foreground transition-all tracking-wide">
                            {currentMaterial?.japaneseFurigana
                                ? parseFurigana(currentMaterial.japaneseFurigana)
                                : currentMaterial?.japaneseText || "暂无内容"
                            }
                        </p>
                        <p className="text-xl text-muted-foreground/70 font-display font-normal">
                            {currentMaterial?.chineseTranslation || ""}
                        </p>
                    </div>
                    {/* 计时器和提示状态 */}
                    <div className="flex flex-col items-center gap-2 mb-8  justify-end">
                        {!isTimerRunning ? (
                            <p className="text-xl text-muted-foreground/50 font-display font-bold ">
                                点击播放按钮后开始计时
                            </p>
                        ) : (
                            <div className="flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
                                </span>
                                <div className="flex items-baseline gap-1.5">
                                    <span className="text-4xl font-bold tabular-nums tracking-tight text-foreground">
                                        {elapsedSeconds}
                                    </span>
                                    <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                                        S
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                    {/* 罗马音输入框 (Typing Input) */}
                    <div className="w-full max-w-2xl mb-8 flex items-center gap-2">
                        <div className="relative group mb-2">
                            <Button onClick={playAudio} onKeyDown={(e) => {
                                if (e.key === 'F2') {
                                    e.preventDefault();
                                    playAudio();
                                }
                            }} className="relative flex items-center justify-center size-24 rounded-full bg-primary text-primary-foreground shadow-xl hover:scale-105 hover:bg-primary/90 transition-all cursor-pointer border-4 border-background">
                                <Play className="w-10 h-10 " fill="currentColor" />
                            </Button>
                        </div>
                        <div className="relative group w-full">
                            <textarea
                                className="w-full h-auto min-h-[80px] bg-card border-2 border-primary/20 text-foreground text-xl md:text-2xl font-display font-medium py-5 pl-6 pr-14 rounded-2xl shadow-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/10 focus-visible:border-primary transition-all placeholder:text-muted-foreground/30 resize-none whitespace-pre-wrap break-words"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSubmit();
                                    }
                                }}
                                rows={1}
                                style={{ fieldSizing: "content" } as React.CSSProperties}
                            />
                            <button
                                onClick={handleSubmit}
                                className="absolute right-4 top-6 text-primary hover:text-primary/80 transition-colors cursor-pointer"
                            >
                                <CheckCircle className="w-8 h-8" strokeWidth={2.5} />
                            </button>
                        </div>
                    </div>

                    {/* 反馈卡片(成功状态) (Feedback Card) */}
                    {practiceResult && (
                        <Card className="w-full max-w-2xl border-secondary/20 rounded-3xl p-8 shadow-xl shadow-secondary/5 flex items-center gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 relative overflow-hidden bg-card/80 backdrop-blur-sm">
                            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-secondary/10 rounded-full blur-2xl"></div>

                            {/* 分数环 (Score Ring) */}
                            <div className={`relative size-28 shrink-0 flex items-center justify-center rounded-full border-4 ${practiceResult.score >= 80 ? 'border-secondary/30' : practiceResult.score >= 50 ? 'border-yellow-400/30' : 'border-red-400/30'}`}>
                                <span className={`text-3xl font-black ${practiceResult.score >= 80 ? 'text-secondary' : practiceResult.score >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                                    {practiceResult.score}
                                </span>
                            </div>

                            <div className="flex-1 flex flex-col gap-2 relative z-10">
                                <h4 className={`text-xl font-bold ${practiceResult.score >= 80 ? 'text-secondary' : practiceResult.score >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                                    {practiceResult.score >= 100 ? '拼写完美！' : practiceResult.score >= 80 ? '继续加油！' : '需要练习'}
                                </h4>
                                {/* diffResult 渲染 */}
                                <p className="text-2xl font-bold font-japanese tracking-wide">
                                    {practiceResult.diffResult.map((item, index) => (
                                        <span
                                            key={index}
                                            className={item.status === 'incorrect' ? 'text-red-600' : 'text-foreground'}
                                        >
                                            {item.chr}
                                        </span>
                                    ))}
                                </p>
                                <div className="flex gap-2 mt-3">
                                    <Badge variant="secondary" className="bg-secondary/10 text-green-900 border-secondary/20 hover:bg-secondary/20 py-1.5 px-3">
                                        <CheckCircle className="w-3.5 h-3.5 mr-1" /> 得分: {practiceResult.score}
                                    </Badge>
                                    <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100 py-1.5 px-3">
                                        <Activity className="w-3.5 h-3.5 mr-1" /> 用时: {practiceResult.time}s
                                    </Badge>
                                </div>
                            </div>
                            <Button size="icon" variant="ghost" className="size-12 rounded-full bg-muted hover:bg-muted/80 text-foreground transition-all hover:rotate-180 duration-500">
                                <RotateCcw className="w-6 h-6" />
                            </Button>
                        </Card>
                    )}
                </div>
            </div>
        </section>
    );
}
