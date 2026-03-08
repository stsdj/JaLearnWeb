import type {
    FavoriteListQueryParams,
    WordFavoriteAddRequest,
    WordFavoriteListResponse,
    ExampleFavoriteAddRequest,
    ExampleFavoriteListResponse,
    FavoriteDeleteRequest,
    ApiResponse
} from "../types/models";
import axiosInstance from '@/services/service';

export const collectApi = {
    collect: {
        getWordFavoriteList: (params: FavoriteListQueryParams) =>
            axiosInstance.get<unknown, ApiResponse<WordFavoriteListResponse>>(`/collections/cards`, { params }),
        getExampleFavoriteList: (params: FavoriteListQueryParams) =>
            axiosInstance.get<unknown, ApiResponse<ExampleFavoriteListResponse>>(`/collections/examples`, { params }),
        addWordFavorite: (data: WordFavoriteAddRequest) =>
            axiosInstance.post<unknown, ApiResponse<{ id: number }>>(`/collections/cards`, data),
        addExampleFavorite: (data: ExampleFavoriteAddRequest) =>
            axiosInstance.post<unknown, ApiResponse<{ id: number }>>(`/collections/examples`, data),
        deleteWordFavorite: (data: FavoriteDeleteRequest) =>
            axiosInstance.delete<unknown, ApiResponse<{ id: number }>>(`/collections/cards/${data.collectionId}`),
        deleteExampleFavorite: (data: FavoriteDeleteRequest) =>
            axiosInstance.delete<unknown, ApiResponse<{ id: number }>>(`/collections/examples/${data.collectionId}`),
    },
};