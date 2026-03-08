import { Sparkles, Play } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function HomeRecommendations() {
    return (
        <section className="flex flex-col gap-4">
            <div className="flex items-center justify-center gap-2 mb-2">
                <Sparkles className="text-accent size-5" />
                <h2 className="text-lg font-bold text-center">为你推荐</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Vocabulary Card */}
                <Card className="home-recommend-card group p-0 overflow-hidden relative border-none">
                    <div className="absolute top-0 right-0 p-3 z-10">
                        <Badge className="bg-background/80 backdrop-blur text-destructive hover:bg-background/90">N4</Badge>
                    </div>
                    <div className="p-6 flex flex-col items-center justify-center flex-1 text-center bg-gradient-to-b from-accent/5 to-transparent h-full min-h-[160px]">
                        <h3 className="text-4xl font-extrabold text-foreground mb-1">桜</h3>
                        <p className="text-base text-accent font-bold mb-2">Sakura</p>
                        <p className="text-xs font-medium text-muted-foreground">"今年的樱花真美。"</p>
                    </div>
                </Card>

                {/* Media Card */}
                <Card className="home-recommend-card group p-0 border-none">
                    <div className="home-card-image-wrapper">
                        <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 home-card-image group-hover:scale-110 flex items-center justify-center text-white/50">
                            Media Cover
                        </div>
                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                            <div className="size-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg text-primary">
                                <Play className="size-5 fill-current ml-0.5" />
                            </div>
                        </div>
                        <div className="absolute top-2 left-2">
                            <Badge variant="default" className="bg-chart-1 hover:bg-chart-1/90 text-white text-[10px] px-2 py-0.5 shadow-sm">听力</Badge>
                        </div>
                    </div>
                    <div className="p-4 flex flex-col flex-1 gap-1">
                        <h3 className="font-bold text-sm text-foreground line-clamp-1">间谍过家家：第4集</h3>
                        <div className="flex gap-2 mt-auto">
                            <Badge variant="secondary" className="text-[10px] font-bold px-1.5 py-0 rounded h-5">2 分钟</Badge>
                        </div>
                    </div>
                </Card>

                {/* Reading Card */}
                <Card className="home-recommend-card group p-0 border-none">
                    <div className="p-4 flex flex-col flex-1 h-full">
                        <div className="flex justify-between items-center mb-2">
                            <Badge variant="outline" className="text-[10px] font-bold text-chart-4 uppercase tracking-wider bg-chart-4/10 border-chart-4/20 px-2 py-0.5">每日阅读</Badge>
                            <span className="text-[10px] font-bold text-muted-foreground">N3</span>
                        </div>
                        <h3 className="font-bold text-base text-foreground mb-2 leading-tight">夏日祭重返东京</h3>
                        <p className="text-xs text-muted-foreground mb-3 line-clamp-3 leading-relaxed">
                            在漫长的停办之后，传统的夏日祭终于回归了，街道上充满了久违的欢声笑语...
                        </p>
                        <Button variant="ghost" size="sm" className="mt-auto w-full h-8 text-xs font-bold text-chart-4 hover:bg-chart-4 hover:text-white transition-colors bg-muted/50">
                            阅读
                        </Button>
                    </div>
                </Card>
            </div>
        </section>
    );
}
