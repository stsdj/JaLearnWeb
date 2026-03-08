import axios, { AxiosError, type AxiosInstance, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios';
import { useLoadingStore } from '../store/use-loading-store';
// 创建axios实例
const axiosInstance: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || '/api', // 请求的默认前缀
    timeout: 10000, // 请求超时时间：10s
    headers: { 'Content-Type': 'application/json' }, // 设置默认请求头
});
// 在文件顶部定义一个全局变量记录定时器
let loadingTimer: NodeJS.Timeout | null = null;
// 请求拦截器
axiosInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        // 进度条立即开始（不延迟）
        useLoadingStore.getState().showProgress();

        // 如果已经有定时器（上一个请求还在跑），先清理掉
        if (loadingTimer) {
            clearTimeout(loadingTimer);
        }

        // 设置一个新的定时器，300ms 后显示加载状态
        loadingTimer = setTimeout(() => {
            useLoadingStore.getState().showLoading();
        }, 300);

        // 在请求里加入token认证信息
        const token = localStorage.getItem('token');
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // 如果是 FormData，删掉默认的 Content-Type，让浏览器自动设置 multipart/form-data（带 boundary）
        if (config.data instanceof FormData) {
            delete config.headers['Content-Type'];
        }

        return config;
    },
    (err: AxiosError) => {
        // 请求发出去就报错了，清理定时器并隐藏
        if (loadingTimer) {
            clearTimeout(loadingTimer);
            loadingTimer = null;
        }
        useLoadingStore.getState().hideProgress();
        useLoadingStore.getState().hideLoading();
        return Promise.reject(err);
    },
);

// 响应拦截器即异常处理
axiosInstance.interceptors.response.use(
    (res: AxiosResponse) => {
        // 核心：接口回来了，首先清理定时器，不让 showLoading 执行
        if (loadingTimer) {
            clearTimeout(loadingTimer);
            loadingTimer = null;
        }
        // 然后隐藏当前的 Loading
        useLoadingStore.getState().hideProgress();
        useLoadingStore.getState().hideLoading();

        // 原有业务逻辑...
        const code = res.data.code;

        // 示例：根据业务code处理
        if (code !== undefined) {
            switch (code) {
                case 0:
                    return res.data;
                case 401:
                    // 登录失效逻辑
                    localStorage.removeItem('token');
                    window.location.href = '/auth';
                    return Promise.reject(new Error('未授权，请重新登录'));
                default:
                    return res.data;
            }
        }
        return res.data;
    },
    (err: AxiosError) => {
        // 核心：接口报错了，也得清理定时器并隐藏
        if (loadingTimer) {
            clearTimeout(loadingTimer);
            loadingTimer = null;
        }
        useLoadingStore.getState().hideProgress();
        useLoadingStore.getState().hideLoading();
        // HTTP 层面的错误处理
        if (err.response) {
            const status = err.response.status;
            switch (status) {
                case 401:
                    console.error('未授权，请登录');
                    break;
                case 403:
                    console.error('拒绝访问');
                    break;
                case 404:
                    console.error('请求的资源不存在');
                    break;
                case 500:
                    console.error('服务器内部错误');
                    break;
                default:
                    console.error(`请求失败: ${status}`);
            }
        } else if (err.message.includes('Network Error')) {
            console.error('网络异常，请检查网络情况!');
        } else if (err.message.includes('timeout')) {
            console.error('请求超时，请重试!');
        }

        return Promise.reject(err);
    },
);

// 导出实例
export default axiosInstance;
