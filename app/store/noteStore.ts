import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { noteApi } from "../api/note";
import type { Note, NoteListQueryParams, NoteListResponse, NoteAddRequest, NoteEditRequest, NoteDeleteRequest } from "../types/models";

interface NoteState {
    noteList: NoteListResponse;
    noteDetail: Note;
    isLoading: boolean;
    isNoteAddOpen: boolean;
    error: string | null;
    noteId: number | null | undefined;
}

interface NoteActions {
    getNoteList: (data: NoteListQueryParams) => Promise<void>;
    addNote: (data: NoteAddRequest) => Promise<void>;
    editNote: (data: NoteEditRequest) => Promise<void>;
    deleteNote: (data: NoteDeleteRequest) => Promise<void>;
    detailNote: (id: number) => Promise<void>;
    setIsNoteAddOpen: (open: boolean) => void;
    resetDetail: () => void;
}

export const useNoteStore = create<NoteState & NoteActions>()(
    immer((set) => ({
        noteList: {
            total: 0,
            list: []
        },
        noteDetail: {
            id: null,
            userId: null,
            title: '',
            content: '',
            categoryId: null,
            cardId: null,
        },
        isLoading: false,
        isNoteAddOpen: false,
        error: null,
        noteId: null,

        getNoteList: async (data) => {
            set((state) => {
                state.isLoading = true;
                state.error = null;
            });
            try {
                const response = await noteApi.note.getNoteList(data);

                if (response.code !== 0) {
                    throw new Error(response.message || '获取笔记列表失败');
                }

                set((state) => {
                    state.noteList = response.data;
                    state.isLoading = false;
                });
            } catch (err: any) {
                set((state) => {
                    state.isLoading = false;
                    state.error = err.message || "获取笔记列表失败";
                });
                throw err;
            }
        },

        addNote: async (data) => {
            set((state) => {
                state.isLoading = true;
                state.error = null;
            });
            try {
                const response = await noteApi.note.addNote(data);

                if (response.code !== 0) {
                    throw new Error(response.message || '添加笔记失败');
                }

                // 添加成功后，我们可以选择推送到列表，或者重新拉取列表
                // 这里选择推送到列表，但由于后端返回的数据可能不完整，可能需要补充字段
                set((state) => {
                    state.noteList.list.push({
                        title: data.title,
                        content: data.content,
                        categoryId: data.categoryId,
                        cardId: data.cardId,
                    });
                    state.noteList.total += 1;
                    state.noteId = response.data.id;
                    state.isLoading = false;
                });
            } catch (error: any) {
                set((state) => {
                    state.isLoading = false;
                    state.error = error.message || "添加笔记失败";
                });
                throw error;
            }
        },

        editNote: async (data) => {
            set((state) => {
                state.isLoading = true;
                state.error = null;
            });
            try {
                const response = await noteApi.note.editNote(data);

                if (response.code !== 0) {
                    throw new Error(response.message || '编辑笔记失败');
                }

                set((state) => {
                    const index = state.noteList.list.findIndex(item => item.id === data.id);
                    if (index) {
                        state.noteList.list[index] = {
                            ...state.noteList.list[index],
                            title: data.title,
                            content: data.content,
                            categoryId: data.categoryId,
                            cardId: data.cardId,
                        };
                    }
                    state.isLoading = false;
                });
            } catch (error: any) {
                set((state) => {
                    state.isLoading = false;
                    state.error = error.message || "编辑笔记失败";
                });
                throw error;
            }
        },

        deleteNote: async (data) => {
            set((state) => {
                state.isLoading = true;
                state.error = null;
            });
            try {
                const response = await noteApi.note.deleteNote(data) as unknown as ApiResponse;

                if (response.code !== 0) {
                    throw new Error(response.message || '删除笔记失败');
                }

                set((state) => {
                    state.noteList.list = state.noteList.list.filter(item => item.id !== data.id);
                    state.isLoading = false;
                });
            } catch (error: any) {
                set((state) => {
                    state.isLoading = false;
                    state.error = error.message || "删除笔记失败";
                });
                throw error;
            }
        },

        detailNote: async (id) => {
            set((state) => {
                state.isLoading = true;
                state.error = null;
            });
            try {
                const response = await noteApi.note.detailNote(id);

                if (response.code !== 0) {
                    throw new Error(response.message || '获取笔记详情失败');
                }

                set((state) => {
                    state.noteDetail = response.data;
                    state.isLoading = false;
                });
            } catch (error: any) {
                set((state) => {
                    state.isLoading = false;
                    state.error = error.message || "获取笔记详情失败";
                });
                throw error;
            }
        },

        setIsNoteAddOpen: (open: boolean) => {
            set((state) => {
                state.isNoteAddOpen = open;
            });
        },
        resetDetail: () => {
            set((state) => {
                state.noteDetail = {
                    id: null,
                    userId: null,
                    title: '',
                    content: '',
                    categoryId: null,
                    cardId: null,
                };
                state.noteId = null;
            });
        },
    }))
);