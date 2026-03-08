import { useState } from "react"
import type { Route } from "./+types/translate"
import { TranslateInput } from "@/components/translates/TranslateInput"
import { TranslateResult } from "@/components/translates/TranslateResult"
// import { TranslateHistory } from "@/components/translates/TranslateHistory"
import { Button } from "@/components/ui/button"
import { ArrowRightLeft, Languages } from "lucide-react"
import { useTranslateStore } from "@/store/translateStore"
import { useShallow } from "zustand/shallow";
export function meta(_: Route.MetaArgs) {
    return [
        { title: "智能翻译 - KanJi" },
        { name: "description", content: "日语-中文智能即时互译" },
    ];
}

export default function TranslatePage() {
    const [sourceText, setSourceText] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [romaji, setRomaji] = useState("");
    const [from, setFrom] = useState("ja");
    const [to, setTo] = useState("zh-CHS");
    const [language, setLanguage] = useState("日语")
    const [activeTab, setActiveTab] = useState("text");
    // 交换源语言和目标语言
    const swapLanguage = () => {
        setFrom(to);
        setTo(from);
        setLanguage(language === "日语" ? "中文" : "日语");
    };
    const { loading, resultList, imgResultList, getTranslateResult, getImgTranslateResult } = useTranslateStore(useShallow((state) => ({
        loading: state.loading,
        resultList: state.resultList,
        imgResultList: state.imgResultList,
        getTranslateResult: state.getTranslateResult,
        getImgTranslateResult: state.getImgTranslateResult,
    })));
    // Mock Translation Logic
    const handleTranslate = () => {
        if (activeTab === "text" && sourceText.trim()) {
            getTranslateResult(sourceText, from, to);
        }
        if (activeTab === "image" && file) {
            getImgTranslateResult(file, from, to);
        }
    };

    const handleClear = () => {
        setSourceText("");
        setFile(null);
        setRomaji("");
    };

    return (
        <main className="flex-1 flex flex-col h-full relative overflow-hidden bg-gray-50/30 dark:bg-black/20">
            {/* Header */}
            <header className="px-6 py-6 lg:px-10 flex flex-wrap justify-between items-end gap-4 shrink-0 transition-opacity">
                {/* <div>
                    <h2 className="text-3xl lg:text-4xl font-black tracking-tighter text-gray-900  mb-1">
                        KanJi <span className="text-gradient-primary">智能翻译</span>
                    </h2>
                    <p className="text-gray-500 font-medium flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></span>
                        日语 ↔ 中文 即时互译
                    </p>
                </div> */}

                {/* Language Switcher */}
                <div className="flex items-center bg-white dark:bg-gray-900 rounded-full p-1.5 shadow-sm border border-gray-200 dark:border-gray-800">
                    <button className="px-6 py-2 rounded-full bg-indigo-50 text-indigo-600 font-bold text-sm transition-all hover:bg-indigo-100">
                        {language}
                    </button>
                    <button onClick={swapLanguage} className="size-8 flex items-center justify-center rounded-full hover:bg-gray-100 mx-1 text-gray-400 transition-colors">
                        <ArrowRightLeft className="size-4" />
                    </button>
                    {
                        language === "日语" ? (
                            <button className="px-6 py-2 rounded-full text-gray-500 hover:bg-gray-100 font-bold text-sm transition-all">
                                中文
                            </button>
                        ) : (
                            <button className="px-6 py-2 rounded-full text-gray-500 hover:bg-gray-100 font-bold text-sm transition-all">
                                日语
                            </button>
                        )
                    }
                </div>
            </header>

            {/* Content Area */}
            <div className="flex-1 flex px-6 lg:px-10 pb-6 gap-8 overflow-hidden">

                {/* Main Translate Section */}
                <div className="flex flex-col gap-6 flex-1 max-w-5xl mx-auto h-full overflow-y-auto scrollbar-hide pb-10">

                    {/* Input Area */}
                    <div className="shrink-0">
                        <TranslateInput
                            value={sourceText}
                            file={file}
                            onChange={setSourceText}
                            onTabChange={setActiveTab}
                            onFileChange={setFile}
                            onClear={handleClear}
                        />
                    </div>

                    {/* Action Button */}
                    <div className="flex justify-center -my-3 z-10 pointer-events-none">
                        <Button
                            className="pointer-events-auto rounded-full px-8 py-6 text-lg font-bold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:scale-105 active:scale-95 transition-all duration-300"
                            onClick={handleTranslate}
                            disabled={
                                loading ||
                                (activeTab === "text" && !sourceText.trim()) ||
                                (activeTab === "image" && !file)
                            }
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                    翻译中...
                                </span>
                            ) : (
                                <span className="flex items-center gap-2">
                                    <Languages className="size-5" />
                                    开始翻译
                                </span>
                            )}
                        </Button>
                    </div>

                    {/* Output Area */}
                    <div className="flex-1 min-h-0">
                        <TranslateResult
                            result={resultList.join("\n")}
                            imgResult={imgResultList}
                            romaji={romaji}
                            loading={loading}
                        />
                    </div>
                </div>

                {/* History Sidebar */}
                {/* <TranslateHistory /> */}

            </div>
        </main>
    )
}
