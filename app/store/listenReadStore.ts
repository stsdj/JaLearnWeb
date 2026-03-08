import { create } from 'zustand';
import { immer } from "zustand/middleware/immer";
import { ListenReadApi } from "../api/listenRead";
import type { ListenReadListQueryParams, ListenReadList, ListenRead } from "../types/models";

interface ListenReadState {
    listenReadList: ListenReadList;
    listenReadDetail: ListenRead;
    isLoading: boolean;
    error: string | null;
}

interface ListenReadActions {
    getListenReadList: (params: ListenReadListQueryParams) => Promise<void>;
    getListenReadDetail: (id: number) => Promise<void>;
    resetDetail: () => void;
}

export const useListenReadStore = create<ListenReadState & ListenReadActions>()(
    immer((set) => ({
        // --- Initial State ---
        listenReadList: {
            total: 0,
            list: [],
        },
        listenReadDetail: {
            id: 0,
            title: "",
            content: "",
            audioUrl: "",
            articleType: "",
            videoUrl: ""
        },
        isLoading: false,
        error: null,

        // --- Actions ---

        getListenReadList: async (data) => {
            set((state) => {
                state.isLoading = true;
                state.error = null;
            });
            try {
                const response = (await ListenReadApi.getListenReadList(data)) as unknown as ApiResponse<ListenReadList>;

                if (response.code !== 0) {
                    throw new Error(response.message || '获取听力列表失败');
                }

                set((state) => {
                    state.listenReadList = response.data;
                    state.isLoading = false;
                });
            } catch (err: any) {
                set((state) => {
                    state.isLoading = false;
                    state.error = err.message || "获取听力列表失败";
                });
                throw err;
            }
        },

        getListenReadDetail: async (id) => {
            set((state) => {
                state.isLoading = true;
                state.error = null;
            });
            try {
                const response = (await ListenReadApi.getListenReadDetail(id)) as unknown as ApiResponse<ListenRead>;

                if (response.code !== 0) {
                    throw new Error(response.message || '获取听力详细失败');
                }

                set((state) => {
                    state.listenReadDetail = response.data;
                    state.isLoading = false;
                });
            } catch (err: any) {
                set((state) => {
                    state.isLoading = false;
                    state.error = err.message || "获取听力详细失败";
                });
                throw err;
            }
        },
        resetDetail: () => {
            set((state) => {
                state.listenReadDetail = {
                    id: 0,
                    title: "",
                    content: "",
                    audioUrl: "",
                    articleType: "",
                    videoUrl: ""
                };
            });
        },
    }))
)