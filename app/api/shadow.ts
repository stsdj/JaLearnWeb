import type {
    ApiResponse,
    ShadowWriteList,
    ShadowWriteListQueryParams,
    ShadowMaterialsAddRequest,
    ShadowPracticeAddRequest,
    ShadowPracticeAddResponse,
    ShadowWriteHistoryList,
    ShadowWriteHistoryQueryParams,
    ShadowBestPracticeParams,
    ShadowBestPracticeRequest
} from "../types/models";
import axiosInstance from '@/services/service';
import axios from 'axios';

export const shadowApi = {
    shadow: {
        /** 获取跟写素材列表 */
        getMaterialList: (params: ShadowWriteListQueryParams) =>
            axiosInstance.get<unknown, ApiResponse<ShadowWriteList>>(`/shadowing/materials`, { params }),

        /** 添加跟写素材 */
        addMaterial: (params: ShadowMaterialsAddRequest) => {
            const formData = new FormData();
            // 按照后端要求的格式：
            // file: 上传的文件
            // data: JSON 数据需要作为 Blob（application/json 类型）传递
            formData.append('file', params.file);
            formData.append('data', new Blob([JSON.stringify(params.data)], { type: 'application/json' }));

            // 使用原生 axios 发送请求，绕过 axiosInstance 的默认 Content-Type 配置
            const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';
            const token = localStorage.getItem('token');

            return axios.post<ApiResponse<void>>(`${baseURL}/shadowing/materials`, formData, {
                headers: {
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
            });
        },
        /** 删除跟写素材 */
        deleteMaterial: (id: number) =>
            axiosInstance.delete<unknown, ApiResponse<void>>(`/shadowing/materials/${id}`),
        /** 获取练习历史列表 */
        getHistoryList: (params: ShadowWriteHistoryQueryParams) =>
            axiosInstance.get<unknown, ApiResponse<ShadowWriteHistoryList>>(`/shadowing/history`, { params }),

        /** 提交练习结果 */
        submitPractice: (data: ShadowPracticeAddRequest) =>
            axiosInstance.post<unknown, ApiResponse<ShadowPracticeAddResponse>>(`/shadowing/practice`, data),
        /** 获取成绩记录 */
        getBestPractice: (params: ShadowBestPracticeParams) =>
            axiosInstance.get<unknown, ApiResponse<ShadowBestPracticeRequest>>(`/shadowing/best-record`, { params }),
    },
};
