import { immer } from "zustand/middleware/immer";
import { create } from "zustand";
import { translateApi } from "../api/translate";

interface translateState {
    loading: boolean;
    error: string | null;
    resultList: any[];
    imgResultList: any[];
}

interface translateActions {
    getTranslateResult: (q: string, from: string, to: string) => Promise<void>;
    getImgTranslateResult: (file: File, from: string, to: string) => Promise<void>;
}

export const useTranslateStore = create<translateState & translateActions>()(immer((set) => ({
    loading: false,
    error: null,
    resultList: [],
    imgResultList: [],
    getTranslateResult: async (q: string, from: string, to: string) => {
        set((state) => {
            state.loading = true;
            state.error = null;
            state.resultList = [];
        });
        try {
            const result = await Promise.race([
                translateApi.translateBack(q, from, to).then((res) => res.data.translation[0]),
                translateApi.translate(q, from, to)
            ]);
            set((state) => {
                state.loading = false;
                state.resultList = [result]
            });
        } catch (err: any) {
            set((state) => {
                state.loading = false;
                state.error = err.message || "翻译失败";
            });
            throw err;
        }
    },
    getImgTranslateResult: async (file: File, from: string, to: string) => {
        set((state) => {
            state.loading = true;
            state.error = null;
            state.imgResultList = [];
        });
        try {
            const result = await translateApi.imgTranslate(file, from, to);
            // resRegions: [{context: "原文", tranContent: "翻译"}, ...]
            const imgResultList = result.data.resRegions.map((item: any) => ({
                context: item.context,
                tranContent: item.tranContent,
            }));
            set((state) => {
                state.loading = false;
                state.imgResultList = imgResultList
            });
        } catch (err: any) {
            set((state) => {
                state.loading = false;
                state.error = err.message || "翻译失败";
            });
            throw err;
        }
    },
})))