import * as React from "react"
import {
    Card,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    Copy,
    Check
} from "lucide-react"

interface ImgResultItem {
    context: string;
    tranContent: string;
}

interface TranslateResultProps {
    result: string;
    imgResult: ImgResultItem[];
    romaji: string;
    loading?: boolean;
}
export function TranslateResult({ result, imgResult, romaji, loading }: TranslateResultProps) {
    const [copied, setCopied] = React.useState(false);

    const handleCopy = async () => {
        if (!result) return;
        try {
            // 检查 Clipboard API 是否可用（需要 HTTPS 或 localhost）
            if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                await navigator.clipboard.writeText(result);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            } else {
                // 降级方案：使用传统的 execCommand
                const textArea = document.createElement('textarea');
                textArea.value = result;
                textArea.style.position = 'fixed';
                textArea.style.left = '-9999px';
                textArea.style.top = '-9999px';
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                try {
                    document.execCommand('copy');
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                } catch (execErr) {
                    console.error("Fallback copy failed:", execErr);
                }
                document.body.removeChild(textArea);
            }
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };

    if (!result && imgResult.length === 0 && !loading) {
        return (
            <div className="h-full flex flex-col justify-center items-center text-gray-300 gap-4 min-h-[300px]">
                <div className="size-32 bg-gray-100 rounded-full animate-pulse opacity-50"></div>
                <p>等待翻译...</p>
            </div>
        )
    }

    return (
        <Card className="flex flex-col h-full shadow-sm border-gray-200 bg-gray-50/50 dark:bg-gray-900/50 min-h-[300px]">
            <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500">翻译结果</h3>
                    <div className="flex gap-2">
                        {/* <Button variant="outline" size="icon" className="size-8 rounded-full bg-white hover:text-indigo-600 hover:border-indigo-200 shadow-sm">
                            <Volume2 className="size-4" />
                        </Button> */}
                        <Button
                            variant="outline"
                            size="icon"
                            className="size-8 rounded-full bg-white hover:text-indigo-600 hover:border-indigo-200 shadow-sm"
                            onClick={handleCopy}
                        >
                            {copied ? <Check className="size-4 text-green-500" /> : <Copy className="size-4" />}
                        </Button>
                        {/* <Button variant="outline" size="icon" className="size-8 rounded-full bg-white hover:text-orange-500 hover:border-orange-200 shadow-sm text-gray-400">
                            <Bookmark className="size-4" />
                        </Button> */}
                    </div>
                </div>

                <div className="flex-1">
                    {loading ? (
                        <div className="space-y-3 animate-pulse">
                            <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                            <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                        </div>
                    ) : (
                        <>
                            {result && (
                                <p className="text-2xl lg:text-3xl font-medium text-gray-900 leading-relaxed selection:bg-indigo-100">
                                    {result}
                                </p>
                            )}
                            {imgResult.length > 0 && (
                                <div className="space-y-4">
                                    {imgResult.map((item, index) => (
                                        <div key={index} className="flex flex-col gap-1 p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
                                            <p className="text-base text-gray-500">{item.context}</p>
                                            <p className="text-xl font-medium text-gray-900 dark:text-gray-100">{item.tranContent}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>

                {romaji && !loading && (
                    <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
                        <p className="text-sm text-gray-500 font-mono tracking-wide">{romaji}</p>
                    </div>
                )}
            </div>

            {/* 核心词汇模块已移除 */}
        </Card>
    )
}
