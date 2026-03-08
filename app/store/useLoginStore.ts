import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { useLoginApi } from "../api/useLogin";
import type { ApiResponse, LoginData, RegisterData, User, LoginResult, RegisterResult } from "../types/models";

/**
 * 登录模块状态定义
 */
interface LoginState {
    /** 当前登录用户信息 */
    user: User | null;
    /** 认证 Token */
    token: string | null;
    /** 用户等级 */
    level: string | null;
    /** 加载状态 */
    isLoading: boolean;
    /** 错误信息 */
    error: string | null;
}

/**
 * 登录模块 Actions 定义
 */
interface LoginActions {
    /** 登录操作 */
    login: (data: LoginData) => Promise<void>;
    /** 注册操作 */
    register: (data: RegisterData) => Promise<void>;
    /** 编辑用户信息 */
    editUserInfo: (data: User) => Promise<void>;
    /** 登出操作 */
    logout: () => void;
    /** 清除错误信息 */
    clearError: () => void;
    /** 手动设置用户信息 (用于初始化或更新) */
    setUser: (user: User) => void;
    getUserInfo: () => void;
}

export const useLoginStore = create<LoginState & LoginActions>()(
    immer((set, get) => ({
        // --- Initial State ---
        user: null,
        // 初始化时从 localStorage 读取 token
        token: typeof localStorage !== "undefined" ? localStorage.getItem("token") : null,
        level: null,
        isLoading: false,
        error: null,

        // --- Actions ---

        login: async (loginData) => {
            set((state) => {
                state.isLoading = true;
                state.error = null;
            });
            try {
                // 调用 API
                // 强制转换类型以匹配 service.ts 拦截器返回的真实结构 (ApiResponse)
                // 拦截器返回 res.data，即 { code, message, data: { ... } }
                const response = (await useLoginApi.user.login(loginData)) as unknown as ApiResponse<LoginResult>;

                // 校验业务状态码 (可选，视后端约定而定，通常 200 表示成功)
                if (response.code !== 0) {
                    throw new Error(response.message || '登录失败');
                }

                // 解构 data 字段中的用户信息
                const { token, userInfo } = response.data;

                set((state) => {
                    state.token = token;
                    state.user = userInfo;
                    state.isLoading = false;
                });

                // 持久化 Token
                localStorage.setItem("token", token);

            } catch (err: any) {
                set((state) => {
                    state.isLoading = false;
                    state.error = err.message || "登录失败";
                });
                throw err;
            }
        },

        register: async (registerData) => {
            set((state) => {
                state.isLoading = true;
                state.error = null;
            });
            try {
                const response = (await useLoginApi.user.register(registerData)) as unknown as ApiResponse<RegisterResult>;

                if (response.code !== 0) {
                    throw new Error(response.message || '注册失败');
                }

                const { token, userInfo } = response.data;

                set((state) => {
                    state.token = token;
                    state.user = userInfo;
                    state.isLoading = false;
                });

                localStorage.setItem("token", token);
            } catch (err: any) {
                set((state) => {
                    state.isLoading = false;
                    state.error = err.message || "注册失败";
                });
                throw err;
            }
        },
        getUserInfo: async () => {
            set((state) => {
                state.isLoading = true;
                state.error = null;
            });
            try {
                const response = (await useLoginApi.user.getUserInfo()) as unknown as ApiResponse<User>;

                if (response.code !== 0) {
                    // throw new Error(response.message || '获取用户信息失败');
                }
                set((state) => {
                    state.user = response.data;
                    state.isLoading = false;
                });
            } catch (err: any) {
                set((state) => {
                    state.isLoading = false;
                    state.error = err.message || "获取用户信息失败";
                });
                throw err;
            }
        },
        editUserInfo: async (data: User) => {
            set((state) => {
                state.isLoading = true;
                state.error = null;
            });
            try {
                const response = (await useLoginApi.user.editUserInfo(data)) as unknown as ApiResponse<User>;

                if (response.code !== 0) {
                    throw new Error(response.message || '编辑用户信息失败');
                }

                // 编辑成功后，调用 getUserInfo 刷新用户数据
                await get().getUserInfo();

            } catch (err: any) {
                set((state) => {
                    state.isLoading = false;
                    state.error = err.message || "编辑用户信息失败";
                });
                throw err;
            }

        },
        logout: () => {
            set((state) => {
                state.user = null;
                state.token = null;
                state.error = null;
            });
            localStorage.removeItem("token");
        },

        clearError: () => {
            set((state) => {
                state.error = null;
            });
        },

        setUser: (user) => {
            set((state) => {
                state.user = user;
            });
        }
    }))
);