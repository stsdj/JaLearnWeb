import type {
    ApiResponse,
    LoginData,
    LoginResult,
    RegisterData,
    RegisterResult,
    User
} from '@/types/models';

import axiosInstance from '@/services/service';
export const useLoginApi = {
    // 用户相关
    user: {
        /** 用户登录 */
        login: (data: LoginData) =>
            axiosInstance.post<unknown, ApiResponse<LoginResult>>('/account/login', data),

        /** 用户注册 */
        register: (data: RegisterData) =>
            axiosInstance.post<unknown, ApiResponse<RegisterResult>>('/account/register', data),
        // 获取用户信息
        getUserInfo: () =>
            axiosInstance.get<unknown, ApiResponse<User>>('/account/profile'),
        editUserInfo: (data: User) =>
            axiosInstance.put<unknown, ApiResponse<User>>('/account/profile', data),
    },

}