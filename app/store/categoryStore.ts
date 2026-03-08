import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { categoryApi } from "../api/cateGories";
import type { CategoryQueryParams, CategoryListResponse, CategoryAddRequest, CategoryDeleteRequest } from "../types/models";
/**
 * 分类模块状态定义
 */

interface CategoryState {
    categoryList: CategoryListResponse;
    categoryType: { id: number; categoryType: string }[];
    categoriesId: number | null;
    loading: boolean;
    error: string | null;
}

interface CategoryActions {
    getCategories: (params: CategoryQueryParams) => Promise<void>;
    addCategory: (data: CategoryAddRequest) => Promise<void>;
    deleteCategory: (data: CategoryDeleteRequest) => Promise<void>;
    setSelectedCategoryId: (id: number | null) => void;
    resetSelection: () => void;
}
export const useCategoryStore = create<CategoryState & CategoryActions>()(
    immer((set) => ({
        categoryList: [],
        categoryType: [],
        categoriesId: null,
        loading: false,
        error: null,
        getCategories: async (data) => {
            set((state) => {
                state.loading = true;
                state.error = null;
            })
            try {
                const response = (await categoryApi.category.getCategories(data)) as unknown as ApiResponse<CategoryListResponse>;
                if (response.code !== 0) {
                    throw new Error(response.message || '获取分类列表失败');
                }
                set((state) => {
                    state.categoryList = response.data;

                    // 仅在无筛选条件（获取全部）时更新分类类型列表，以保留完整的筛选选项
                    if (!data.type) {
                        const uniqueTypes = new Map();
                        response.data.forEach((item) => {
                            if (!uniqueTypes.has(item.categoryType)) {
                                uniqueTypes.set(item.categoryType, {
                                    id: item.id,
                                    categoryType: item.categoryType
                                });
                            }
                        });
                        state.categoryType = Array.from(uniqueTypes.values());
                    }

                    state.loading = false;
                })
            } catch (err: any) {
                set((state) => {
                    state.loading = false;
                    state.error = err.message || "获取分类列表失败";
                })
                throw err;
            }
        },
        addCategory: async (data) => {
            set((state) => {
                state.loading = true;
                state.error = null;
            })
            try {
                const response = (await categoryApi.category.addCategory(data)) as unknown as ApiResponse<{ id: number }>;
                if (response.code !== 0) {
                    throw new Error(response.message || '添加分类失败');
                }
                set((state) => {
                    state.categoryList.push({ // 直接 push 到数组
                        categoryName: data.categoryName,
                        categoryType: data.categoryType
                    });
                    state.loading = false;
                })
            } catch (err: any) {
                set((state) => {
                    state.loading = false;
                    state.error = err.message || "添加分类失败";
                })
                throw err;
            }
        },
        deleteCategory: async (data) => {
            set((state) => {
                state.loading = true;
                state.error = null;
            })
            try {
                const response = (await categoryApi.category.deleteCategory(data)) as unknown as ApiResponse;
                if (response.code !== 0) {
                    throw new Error(response.message || '删除分类失败');
                }
                set((state) => {
                    state.loading = false;
                    state.categoriesId = null;
                    // 直接对数组进行 filter
                    state.categoryList = state.categoryList.filter((item) => item.id !== data.id);
                })
            } catch (err: any) {
                set((state) => {
                    state.loading = false;
                    state.error = err.message || "删除分类失败";
                })
                throw err;
            }
        },
        setSelectedCategoryId: (id) => {
            set((state) => {
                state.categoriesId = id;
            })
        },
        resetSelection: () => {
            set((state) => {
                state.categoriesId = null;
            })
        }
    }))
);