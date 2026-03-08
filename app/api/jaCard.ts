import type { ApiResponse, CardListQueryParams, CardDetailQueryParams, CardListResponse, CardDetailResponse, TagListResponse } from '@/types/models';

import axiosInstance from '@/services/service';

export const jaCardApi = {
    card: {
        getCardList: (params: CardListQueryParams) =>
            axiosInstance.get<unknown, ApiResponse<CardListResponse>>(`/cards`, { params }),
        getTagList: () =>
            axiosInstance.get<unknown, ApiResponse<TagListResponse>>(`/cards/tags`),
        getCardDetail: (params: CardDetailQueryParams) =>
            axiosInstance.get<unknown, ApiResponse<CardDetailResponse>>(`/cards/${params.id}`),
    },
}