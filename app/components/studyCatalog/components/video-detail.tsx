import { useListenReadStore } from "~/store/listenReadStore";
import { useShallow } from "zustand/shallow";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export function VideoDetail() {
    const { listenReadDetail, isLoading } = useListenReadStore(
        useShallow((state) => ({
            listenReadDetail: state.listenReadDetail,
            isLoading: state.isLoading
        }))
    );

    if (isLoading) {
        return <div className="flex items-center justify-center h-full text-muted-foreground">加载中...</div>;
    }

    if (!listenReadDetail || !listenReadDetail.id) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <p>请从左侧选择一个视频课程</p>
            </div>
        );
    }

    return (
        <ScrollArea className="h-full w-full bg-white">
            <div className="p-8 max-w-4xl mx-auto space-y-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">{listenReadDetail.title}</h2>
                    <div className="flex items-center gap-2 mt-2">
                        <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                            {listenReadDetail.articleType || '视频'}
                        </Badge>
                    </div>
                </div>

                <Separator />

                {/* 视频播放器 */}
                {listenReadDetail.videoUrl && (
                    <div className="rounded-xl overflow-hidden bg-black aspect-video shadow-lg">
                        <video
                            src={listenReadDetail.videoUrl}
                            controls
                            className="w-full h-full"
                        >
                            您的浏览器不支持视频播放。
                        </video>
                    </div>
                )}

                {/* 音频播放器 */}
                {listenReadDetail.audioUrl && !listenReadDetail.videoUrl && (
                    <div className="bg-gray-50 p-4 rounded-xl border">
                        <audio
                            src={listenReadDetail.audioUrl}
                            controls
                            className="w-full"
                        >
                            您的浏览器不支持音频播放。
                        </audio>
                    </div>
                )}

                {/* 内容文本 */}
                {listenReadDetail.content && (
                    <div className="prose prose-gray max-w-none">
                        <div className="whitespace-pre-wrap text-lg leading-relaxed text-gray-700">
                            {listenReadDetail.content}
                        </div>
                    </div>
                )}
            </div>
        </ScrollArea>
    );
}
