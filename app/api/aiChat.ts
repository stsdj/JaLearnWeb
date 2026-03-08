import type { SceneResponse } from '@/types/models';
import axiosInstance from '@/services/service';

export const aiChatApi = {
    aiChat: {
        getSceneList: () =>
            axiosInstance.get<unknown, ApiResponse<SceneResponse>>(`/ai/assistant/presets/roleplay`),
    }
}