import CryptoJS from 'crypto-js';
import type { TranslateRequest } from '@/types/models';
import axiosInstance from '@/services/service';
// 有道 API 配置
const YOUDAO_APP_KEY = '41bc663ef8d0bf45';
const YOUDAO_APP_SECRET = 'PXklhWDEBCrAdUomWOdtDt4Tzn2KjCSn';
// 使用 Nginx 代理路径，避免 CORS 问题（注意末尾斜杠，避免 301 重定向）
const YOUDAO_API_URL = '/youdao-api';

/**
 * 截断查询文本（用于签名）
 * @param q 查询文本
 * @returns 截断后的文本
 */
function truncate(q: string): string {
    const len = q.length;
    if (len <= 20) return q;
    return q.substring(0, 10) + len + q.substring(len - 10, len);
}

/**
 * 生成签名
 * @param q 查询文本
 * @param salt 随机数
 * @param curtime 时间戳
 * @returns SHA256签名
 */
function generateSign(q: string, salt: string, curtime: string): string {
    const str = YOUDAO_APP_KEY + truncate(q) + salt + curtime + YOUDAO_APP_SECRET;
    return CryptoJS.SHA256(str).toString(CryptoJS.enc.Hex);
}

/**
 * 构建翻译请求参数
 * @param q 查询文本
 * @param from 源语言
 * @param to 目标语言
 * @returns TranslateRequest
 */
function buildTranslateRequest(q: string, from: string, to: string): TranslateRequest {
    const salt = new Date().getTime().toString();
    const curtime = Math.round(new Date().getTime() / 1000).toString();
    const sign = generateSign(q, salt, curtime);

    return {
        q,
        appKey: YOUDAO_APP_KEY,
        salt,
        from,
        to,
        sign,
        signType: 'v3',
        curtime,
    };
}

export const translateApi = {
    /**
     * 翻译文本
     * @param q 查询文本
     * @param from 源语言 (如 'ja' 日语, 'zh-CHS' 简体中文)
     * @param to 目标语言
     * @returns 翻译结果
     */
    translate: async (q: string, from: string, to: string) => {
        const params = buildTranslateRequest(q, from, to);

        // 使用 JSONP 方式调用（有道 API 支持 JSONP）
        // 由于浏览器环境限制，我们使用 URLSearchParams 构建查询字符串
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            searchParams.append(key, value);
        });

        // 发送 POST 请求
        const response = await fetch(YOUDAO_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: searchParams.toString(),
        });

        if (!response.ok) {
            throw new Error(`翻译请求失败: ${response.status}`);
        }

        return response.json();
    },
    translateBack: (query: string, from: string, to: string) =>
        axiosInstance.post<unknown, ApiResponse<any>>(`/translation/text`, {
            query,
            from,
            to,
        }),
    imgTranslate: (file: File, from: string, to: string) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('data', new Blob([JSON.stringify({ from, to })], { type: 'application/json' }));
        return axiosInstance.post<unknown, ApiResponse<any>>(`/translation/image`, formData);
    },
};
