import { VideoSidebar } from "./video-sidebar";
import { VideoDetail } from "./video-detail";

export function VideoList() {
    return (
        <div className="flex h-full w-full overflow-hidden bg-white">
            {/* 左侧视频列表 */}
            <VideoSidebar />

            {/* 右侧视频详情 */}
            <main className="flex-1 flex flex-col min-w-0 bg-white">
                <VideoDetail />
            </main>
        </div>
    );
}
