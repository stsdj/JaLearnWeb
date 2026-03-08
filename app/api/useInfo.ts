import type { ApiResponse, User } from '@/types/models';

import axiosInstance from '@/services/service';
export const useInfoApi = {
    // 用户相关
    user: {
        getUserInfo: () =>
            axiosInstance.get<unknown, ApiResponse<User>>('/account/profile'),
        editUserInfo: (data: User) =>
            axiosInstance.put<unknown, ApiResponse<User>>('/account/profile', data),
    },
}