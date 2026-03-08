import { immer } from "zustand/middleware/immer";
import { create } from "zustand";
import { collectApi } from "../api/collect";
import type {
    FavoriteListQueryParams,
    WordFavoriteAddRequest,
    WordFavoriteListResponse,
    ExampleFavoriteAddRequest,
    ExampleFavoriteListResponse,
    FavoriteDeleteRequest,
} from "../types/models";

interface CollectState {
    wordFavoriteList: WordFavoriteListResponse;
    exampleFavoriteList: ExampleFavoriteListResponse;
    loading: boolean;
    error: string | null;
}

interface CollectActions {
    getWordFavoriteList: (params: FavoriteListQueryParams) => Promise<void>;
    getExampleFavoriteList: (params: FavoriteListQueryParams) => Promise<void>;
    addWordFavorite: (data: WordFavoriteAddRequest) => Promise<void>;
    addExampleFavorite: (data: ExampleFavoriteAddRequest) => Promise<void>;
    deleteWordFavorite: (data: FavoriteDeleteRequest) => Promise<void>;
    deleteExampleFavorite: (data: FavoriteDeleteRequest) => Promise<void>;
}

// 初始状态结构
const initialState: CollectState = {
    wordFavoriteList: { total: 0, list: [] },
    exampleFavoriteList: { total: 0, list: [] },
    loading: false,
    error: null,
};

export const useCollectStore = create<CollectState & CollectActions>()(immer((set) => ({
    ...initialState,

    getWordFavoriteList: async (params) => {
        set((state) => {
            state.loading = true;
            state.error = null;
        });
        try {
            const response = await collectApi.collect.getWordFavoriteList(params);
            if (response.code !== 0) {
                throw new Error(response.message || '获取单词收藏列表失败');
            }
            set((state) => {
                state.wordFavoriteList = response.data;
                state.loading = false;
            });
        } catch (err: any) {
            set((state) => {
                state.loading = false;
                state.error = err.message || "获取单词收藏列表失败";
            });
            throw err;
        }
    },

    getExampleFavoriteList: async (params) => {
        set((state) => {
            state.loading = true;
            state.error = null;
        });
        try {
            const response = await collectApi.collect.getExampleFavoriteList(params);
            if (response.code !== 0) {
                throw new Error(response.message || '获取例句收藏列表失败');
            }
            set((state) => {
                state.exampleFavoriteList = response.data;
                state.loading = false;
            });
        } catch (err: any) {
            set((state) => {
                state.loading = false;
                state.error = err.message || "获取例句收藏列表失败";
            });
            throw err;
        }
    },

    addWordFavorite: async (data) => {
        set((state) => {
            state.loading = true;
            state.error = null;
        });
        try {
            const response = await collectApi.collect.addWordFavorite(data);
            if (response.code !== 0) {
                throw new Error(response.message || '添加单词收藏失败');
            }
            // 成功后建议重新获取列表或根据需要进行乐观更新
            set((state) => {
                state.loading = false;
            });
        } catch (err: any) {
            set((state) => {
                state.loading = false;
                state.error = err.message || "添加单词收藏失败";
            });
            throw err;
        }
    },

    addExampleFavorite: async (data) => {
        set((state) => {
            state.loading = true;
            state.error = null;
        });
        try {
            const response = await collectApi.collect.addExampleFavorite(data);
            if (response.code !== 0) {
                throw new Error(response.message || '添加例句收藏失败');
            }
            set((state) => {
                state.loading = false;
            });
        } catch (err: any) {
            set((state) => {
                state.loading = false;
                state.error = err.message || "添加例句收藏失败";
            });
            throw err;
        }
    },
    deleteExampleFavorite: async (data) => {
        set((state) => {
            state.loading = true;
            state.error = null;
        });
        try {
            const response = await collectApi.collect.deleteExampleFavorite(data);
            if (response.code !== 0) {
                throw new Error(response.message || '删除例句收藏失败');
            }
            set((state) => {
                state.loading = false;
                // 从列表中过滤掉已删除的 ID
                state.exampleFavoriteList.list = state.exampleFavoriteList.list.filter((item) => item.collectionId !== data.collectionId);
                state.exampleFavoriteList.total = state.exampleFavoriteList.list.length;
            });
        } catch (err: any) {
            set((state) => {
                state.loading = false;
                state.error = err.message || "删除例句收藏失败";
            });
            throw err;
        }
    },
    deleteWordFavorite: async (data) => {
        set((state) => {
            state.loading = true;
            state.error = null;
        });
        try {
            const response = await collectApi.collect.deleteWordFavorite(data);
            if (response.code !== 0) {
                throw new Error(response.message || '删除单词收藏失败');
            }
            set((state) => {
                state.loading = false;
                // 从列表中过滤掉已删除的 ID
                state.wordFavoriteList.list = state.wordFavoriteList.list.filter((item) => item.collectionId !== data.collectionId);
                state.wordFavoriteList.total = state.wordFavoriteList.list.length;
            });
        } catch (err: any) {
            set((state) => {
                state.loading = false;
                state.error = err.message || "删除单词收藏失败";
            });
            throw err;
        }
    },

})));