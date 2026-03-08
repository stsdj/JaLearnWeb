import { PlayListPanel } from "~/components/shadow/components/PlayListPanel";
import { PracticePanel } from "~/components/shadow/components/PracticePanel";

export function ShadowingLayout() {
    return (
        <div className="flex flex-col md:flex-row h-[calc(100vh-1rem)] overflow-hidden bg-background">
            {/* 侧边播放列表 (420px fixed on desktop) */}
            <PlayListPanel />
            {/* 主练习区域 */}
            <PracticePanel />
        </div>
    );
}
