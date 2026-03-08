import { LayoutTemplate, Sparkles } from "lucide-react";

export function LexiconEmptyState() {
    return (
        <div className="lexicon-empty-container">
            <div className="text-center animate-in fade-in zoom-in duration-700">
                {/* 高级感装饰容器 */}
                <div className="relative w-40 h-40 mx-auto mb-8 group cursor-default">
                    {/* 背景装饰光晕 */}
                    <div className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-200/40 rounded-full blur-xl animate-pulse"></div>
                    <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-primary/20 rounded-full blur-2xl animate-pulse delay-700"></div>

                    {/* 阴影层 */}
                    <div className="absolute inset-0 bg-primary/10 rounded-[2.5rem] transform translate-y-3 group-hover:translate-y-2 transition-transform duration-500 blur-sm"></div>

                    {/* 主容器：玻璃拟态效果 (已提取到 app.css) */}
                    <div className="lexicon-empty-card group-hover:-translate-y-2">
                        <div className="relative">
                            <LayoutTemplate className="w-16 h-16 text-primary animate-pulse" />
                            <div className="absolute -top-1 -right-1">
                                <Sparkles className="w-6 h-6 text-yellow-500 fill-yellow-500/20" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 文案展示 */}
                <div className="space-y-2">
                    <h2 className="lexicon-empty-title">
                        在左侧选择一个词库文件或卡片吧
                    </h2>
                    {/* <p className="text-muted-foreground font-medium tracking-wide">
                        在左侧选择一个词库文件吧
                    </p> */}
                </div>
            </div>
        </div>
    );
}
