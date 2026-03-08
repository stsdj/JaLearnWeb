import { immer } from "zustand/middleware/immer";
import { create } from "zustand";
import { shadowApi } from "../api/shadow";
import type {
    ShadowWrite,
    ShadowWriteList,
    ShadowWriteListQueryParams,
    ShadowMaterialsAddRequest,
    ShadowPracticeAddRequest,
    ShadowWriteHistoryList,
    ShadowWriteHistoryQueryParams,
    ShadowPracticeAddResponse,
    ShadowBestPracticeParams,
    ShadowBestPracticeRequest
} from "../types/models";

interface ShadowState {
    materialList: ShadowWriteList;
    selectedMaterial: ShadowWrite | null;
    historyList: ShadowWriteHistoryList;
    practiceResult: ShadowPracticeAddResponse | null;
    bestPractice: ShadowBestPracticeRequest | null;
    bestPracticeRecords: Record<number, number | null>; // materialId -> score 的映射
    loading: boolean;
    error: string | null;
}

interface ShadowActions {
    getMaterialList: (params: ShadowWriteListQueryParams) => Promise<void>;
    addMaterial: (data: ShadowMaterialsAddRequest) => Promise<void>;
    deleteMaterial: (id: number) => Promise<void>;
    getHistoryList: (params: ShadowWriteHistoryQueryParams) => Promise<void>;
    submitPractice: (data: ShadowPracticeAddRequest) => Promise<ShadowPracticeAddResponse>;
    clearPracticeResult: () => void;
    setSelectedMaterial: (material: ShadowWrite | null) => void;
    setPracticeResult: () => void;
    getBestPractice: (params: ShadowBestPracticeParams) => Promise<void>;
    getBestPracticeRecords: (materialIds: number[]) => Promise<Record<number, number | null>>;
}

// 初始状态结构
const initialState: ShadowState = {
    materialList: { total: 0, list: [] },
    selectedMaterial: null,
    historyList: { total: 0, list: [] },
    practiceResult: null,
    bestPractice: {
        id: null,
        score: null,
        durationSeconds: null
    },
    bestPracticeRecords: {}, // 初始化为空对象
    loading: false,
    error: null,
};

export const useShadowStore = create<ShadowState & ShadowActions>()(immer((set) => ({
    ...initialState,

    getMaterialList: async (params) => {
        set((state) => {
            state.loading = true;
            state.error = null;
        });
        try {
            const response = await shadowApi.shadow.getMaterialList(params);
            if (response.code !== 0) {
                throw new Error(response.message || '获取跟写素材列表失败');
            }
            set((state) => {
                state.materialList = response.data;
                state.loading = false;
            });
        } catch (err: any) {
            set((state) => {
                state.loading = false;
                state.error = err.message || "获取跟写素材列表失败";
            });
            throw err;
        }
    },

    addMaterial: async (data) => {
        set((state) => {
            state.loading = true;
            state.error = null;
        });
        try {
            const response = await shadowApi.shadow.addMaterial(data);
            // 原生 axios 返回 { data: {...} } 结构，需要从 response.data 中提取
            const result = response.data;
            if (result.code !== 0) {
                throw new Error(result.message || '添加跟写素材失败');
            }
            set((state) => {
                state.loading = false;
            });
        } catch (err: any) {
            set((state) => {
                state.loading = false;
                state.error = err.message || "添加跟写素材失败";
            });
            throw err;
        }
    },

    deleteMaterial: async (id) => {
        set((state) => {
            state.loading = true;
            state.error = null;
        });
        try {
            const response = await shadowApi.shadow.deleteMaterial(id);
            if (response.code !== 0) {
                throw new Error(response.message || '删除跟写素材失败');
            }
            set((state) => {
                state.loading = false;
                // 从列表中过滤掉已删除的素材
                state.materialList.list = state.materialList.list.filter((item) => item.id !== id);
                state.materialList.total = state.materialList.list.length;
            });
        } catch (err: any) {
            set((state) => {
                state.loading = false;
                state.error = err.message || "删除跟写素材失败";
            });
            throw err;
        }
    },

    getHistoryList: async (params) => {
        set((state) => {
            state.loading = true;
            state.error = null;
        });
        try {
            const response = await shadowApi.shadow.getHistoryList(params);
            if (response.code !== 0) {
                throw new Error(response.message || '获取练习历史列表失败');
            }
            set((state) => {
                state.historyList = response.data;
                state.loading = false;
            });
        } catch (err: any) {
            set((state) => {
                state.loading = false;
                state.error = err.message || "获取练习历史列表失败";
            });
            throw err;
        }
    },

    submitPractice: async (data) => {
        set((state) => {
            state.loading = true;
            state.error = null;
        });
        try {
            const response = await shadowApi.shadow.submitPractice(data);
            if (response.code !== 0) {
                throw new Error(response.message || '提交练习结果失败');
            }
            set((state) => {
                state.practiceResult = response.data;
                state.loading = false;
            });
            return response.data;
        } catch (err: any) {
            set((state) => {
                state.loading = false;
                state.error = err.message || "提交练习结果失败";
            });
            throw err;
        }
    },

    getBestPractice: async (params) => {
        set((state) => {
            state.loading = true;
            state.error = null;
        });
        try {
            const response = await shadowApi.shadow.getBestPractice(params);
            if (response.code !== 0) {
                throw new Error(response.message || '获取最佳练习失败');
            }
            set((state) => {
                state.bestPractice = response.data;

                state.loading = false;
            });
        } catch (err: any) {
            set((state) => {
                state.loading = false;
                state.error = err.message || "获取最佳练习失败";
            });
            throw err;
        }
    },

    clearPracticeResult: () => {
        set((state) => {
            state.practiceResult = null;
        });
    },

    setSelectedMaterial: (material) => {
        set((state) => {
            state.selectedMaterial = material;
        });
    },
    setPracticeResult: () => {
        set((state) => {
            state.practiceResult = null;
        });
    },

    getBestPracticeRecords: async (materialIds) => {
        const records: Record<number, number | null> = {};

        // 使用 Promise.allSettled 并行获取所有题目的最佳成绩
        const results = await Promise.allSettled(
            materialIds.map(async (materialId) => {
                try {
                    const response = await shadowApi.shadow.getBestPractice({ materialId });
                    if (response.code === 0 && response.data) {
                        return { materialId, score: response.data.score };
                    }
                    return { materialId, score: null };
                } catch {
                    return { materialId, score: null };
                }
            })
        );

        // 处理结果
        results.forEach((result) => {
            if (result.status === 'fulfilled') {
                records[result.value.materialId] = result.value.score;
            }
        });

        // 更新 store 状态
        set((state) => {
            state.bestPracticeRecords = { ...state.bestPracticeRecords, ...records };
        });

        return records;
    },

})));
