import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { jaCardApi } from "../api/jaCard";
import type { ApiResponse, CardDetailQueryParams, CardDetailResponse, CardListQueryParams, CardListResponse, Example, TagListResponse } from "../types/models";

/**
 * 卡片模块状态定义
 */
interface CardState {
    /** 卡片列表 */
    cardList: CardListResponse;
    /** 卡片详细 */
    cardDetail: CardDetailResponse;
    /** 卡片例句 */
    examples: Example[];
    /** 标签列表 */
    tagList: TagListResponse;
    /** 搜索关键词 */
    searchKeyword: string;
    /** 加载状态 */
    isLoading: boolean;
    /** 错误信息 */
    error: string | null;
}

/**
 * 卡片模块 Actions 定义
 */
interface CardActions {
    /** 获取卡片列表 */
    getCardList: (data: CardListQueryParams) => Promise<void>;
    /** 获取标签列表 */
    getTagList: () => Promise<void>;
    /** 获取卡片详细 */
    getCardDetail: (data: CardDetailQueryParams) => Promise<void>;
    /** 设置搜索关键词 */
    setSearchKeyword: (keyword: string) => void;
    /** 清空搜索关键词 */
    clearSearchKeyword: () => void;
    resetDetail: () => void;
}

export const useCardStore = create<CardState & CardActions>()(
    immer((set) => ({
        // --- Initial State ---
        cardList: {
            total: 0,
            list: [],
        },
        cardDetail: {
            card: {
                id: 0,
                japaneseContent: '',
                reading: '',
                pitchAccent: '',
                partOfSpeech: '',
                chineseDefinition: '',
                wordAudioUrl: '',
            },
            examples: [],
            tags: [],
        },
        tagList: [],
        examples: [],
        searchKeyword: '',
        isLoading: false,
        error: null,

        // --- Actions ---

        getCardList: async (data) => {
            set((state) => {
                state.isLoading = true;
                state.error = null;
            });
            try {
                const response = (await jaCardApi.card.getCardList(data)) as unknown as ApiResponse<CardListResponse>;

                if (response.code !== 0) {
                    throw new Error(response.message || '获取卡片列表失败');
                }

                set((state) => {
                    state.cardList = response.data;
                    state.isLoading = false;
                });
            } catch (err: any) {
                set((state) => {
                    state.isLoading = false;
                    state.error = err.message || "获取卡片列表失败";
                });
                throw err;
            }
        },

        getCardDetail: async (data) => {
            set((state) => {
                state.isLoading = true;
                state.error = null;
            });
            try {
                const response = (await jaCardApi.card.getCardDetail(data)) as unknown as ApiResponse<CardDetailResponse>;

                if (response.code !== 0) {
                    throw new Error(response.message || '获取卡片详细失败');
                }

                set((state) => {
                    state.cardDetail = response.data;
                    state.examples = response.data.examples;
                    state.isLoading = false;
                });
            } catch (err: any) {
                set((state) => {
                    state.isLoading = false;
                    state.error = err.message || "获取卡片详细失败";
                });
                throw err;
            }
        },
        getTagList: async () => {
            set((state) => {
                state.isLoading = true;
                state.error = null;
            });
            try {
                const response = (await jaCardApi.card.getTagList()) as unknown as ApiResponse<TagListResponse>;

                if (response.code !== 0) {
                    throw new Error(response.message || '获取标签列表失败');
                }

                set((state) => {
                    state.tagList = response.data;
                    state.isLoading = false;
                });
            } catch (err: any) {
                set((state) => {
                    state.isLoading = false;
                    state.error = err.message || "获取标签列表失败";
                });
                throw err;
            }
        },
        setSearchKeyword: (keyword) => {
            set((state) => {
                state.searchKeyword = keyword;
            });
        },

        clearSearchKeyword: () => {
            set((state) => {
                state.searchKeyword = '';
                state.cardList = {
                    total: 0,
                    list: [],
                };
            });
        },
        resetDetail: () => {
            set((state) => {
                state.cardDetail = {
                    card: {
                        id: 0,
                        japaneseContent: '',
                        reading: '',
                        pitchAccent: '',
                        partOfSpeech: '',
                        chineseDefinition: '',
                        wordAudioUrl: '',
                    },
                    examples: [],
                    tags: [],
                };
                state.examples = [];
            });
        },
    }))
)