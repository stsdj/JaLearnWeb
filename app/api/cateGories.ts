import type { ApiResponse, CategoryQueryParams, CategoryAddRequest, CategoryDeleteRequest, CategoryListResponse } from '@/types/models';

import axiosInstance from '@/services/service';

export const categoryApi = {
    category: {
        getCategories: (params: CategoryQueryParams) =>
            axiosInstance.get<unknown, ApiResponse<CategoryListResponse>>(`/categories`, { params }),
        addCategory: (data: CategoryAddRequest) =>
            axiosInstance.post<unknown, ApiResponse<CategoryAddRequest>>(`/categories`, data),
        deleteCategory: (data: CategoryDeleteRequest) =>
            axiosInstance.delete<unknown, ApiResponse<{ id: number }>>(`/categories/${data.id}`),
    },
}   