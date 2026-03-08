import { immer } from "zustand/middleware/immer";
import { create } from "zustand";

interface StudyCatalogState {
    selectedLevel: string;
    selectedContentId: string | null;
    selectedTagId: number | null; // 当前选中的标签ID
    setSelectedLevel: (level: string) => void;
    setSelectedContentId: (id: string | null) => void;
    setSelectedTagId: (tagId: number | null) => void;
}
interface StudyCatalogActions {
    setSelectedLevel: (level: string) => void;
    setSelectedContentId: (id: string | null) => void;
    setSelectedTagId: (tagId: number | null) => void;
}

export const useStudyCatalogStore = create<StudyCatalogState & StudyCatalogActions>()(immer((set) => ({
    selectedLevel: "0基础",
    selectedContentId: null,
    selectedTagId: null,
    setSelectedLevel: (level: string) => {
        set((state) => {
            state.selectedLevel = level;
            state.selectedContentId = null;
            state.selectedTagId = null; // 切换等级时重置 tagId
        });
    },
    setSelectedContentId: (id: string | null) => {
        set((state) => {
            state.selectedContentId = id;
        });
    },
    setSelectedTagId: (tagId: number | null) => {
        set((state) => {
            state.selectedTagId = tagId;
        });
    },
}))
);

