import type { ApiResponse, ListenRead, ListenReadList, ListenReadListQueryParams } from '@/types/models';

import axiosInstance from '@/services/service';

export const ListenReadApi = {
    getListenReadList: (params: ListenReadListQueryParams) => {
        return axiosInstance.get<ApiResponse<ListenReadList>>('/listening/articles', { params });
    },
    getListenReadDetail: (id: number) => {
        return axiosInstance.get<ApiResponse<ListenRead>>(`/listening/articles/${id}`);
    }
}