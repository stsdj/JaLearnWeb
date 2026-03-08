
import { type MetaFunction } from "react-router";
import { useEffect } from "react";
import { NoteSidebar } from "~/components/note/components/note-sidebar";
import { NoteEmptyState } from "~/components/note/components/note-empty-state";
import { NoteAddOrDetail } from "~/components/note/components/note-addOrdetail";
import { useNoteStore } from "~/store/noteStore";
import { useShallow } from 'zustand/react/shallow';
export const meta: MetaFunction = () => {
    return [
        { title: "JaLearn - 学习笔记" },
        { name: "description", content: "管理并浏览你的日语学习笔记。" },
    ];
};

export default function NotesPage() {
    const { resetDetail, noteDetail } = useNoteStore(
        useShallow((state) => ({
            noteDetail: state.noteDetail,
            resetDetail: state.resetDetail,
        }))
    );

    // 页面卸载时重置选中状态
    useEffect(() => {
        return () => {
            resetDetail();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="flex h-[calc(100vh-(--spacing(16))-(--spacing(4)))] -m-4 overflow-hidden bg-background">
            {/* 这里的 -m-4 是为了抵消 root.tsx 中给子组件添加的 p-4，实现全屏贴边效果 */}

            {/* 笔记列表侧边栏 (由 mock 数据驱动) */}
            <NoteSidebar />

            {/* 主查看区域 */}
            <main className="flex-1 flex flex-col min-w-0">
                {/* 目前暂无选中文件，展示空白状态 */}
                {noteDetail.title === "" ?
                    <NoteEmptyState /> :
                    <NoteAddOrDetail />
                }
            </main>
        </div>
    );
}
