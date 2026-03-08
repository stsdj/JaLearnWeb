import { VocabSidebar } from "./vocab-sidebar";
import { CardDetail } from "@/components/search/components/card-detail";

export function VocabListContainer() {
    return (
        <div className="flex h-full w-full overflow-hidden bg-white">
            {/* 左侧单词列表 */}
            <VocabSidebar />

            {/* 右侧单词详情 */}
            <main className="flex-1 flex flex-col min-w-0 bg-white">
                <CardDetail />
            </main>
        </div>
    );
}
