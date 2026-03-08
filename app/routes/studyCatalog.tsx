import { StudyCatalogSidebar } from "~/components/studyCatalog/components/study-catalog-sidebar";
import { StudyCatalogContent } from "~/components/studyCatalog/components/study-catalog-content";
import { useStudyCatalogStore } from "~/store/studyCatalog";
import { useShallow } from "zustand/react/shallow";

export default function StudyCatalog() {
    const { selectedLevel } = useStudyCatalogStore(
        useShallow((state) => ({
            selectedLevel: state.selectedLevel,
        }))
    );

    return (
        <div className="flex h-[calc(100vh-(--spacing(16))-(--spacing(4)))] -m-4 overflow-hidden bg-background">
            {/* 左侧侧边栏 */}
            <StudyCatalogSidebar />

            {/* 右侧主内容区 */}
            <main className="flex-1 flex flex-col min-w-0">
                <StudyCatalogContent key={selectedLevel} />
            </main>
        </div>
    )
}
