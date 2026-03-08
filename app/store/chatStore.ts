import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import {
    createChatSSE,
    createRolePlaySSE,
    SSEClient,
} from "@/services/sseClient";
import type { SceneResponse } from "@/types/models";
import { aiChatApi } from "@/api/aiChat";

export interface ChatMessage {
    id: string;
    role: "user" | "assistant" | "system";
    content: string;
    timestamp: number;
}

export interface grammarPolishResponse {
    original: string;
    polished: string;
    errors: [
        {
            part: string;
            correction: string;
            explanation: string;
        }
    ];
    overallExplanation: string;
}

export interface ChatState {
    messages: ChatMessage[];
    input: string;
    text: string;
    grammarPolishResult: grammarPolishResponse | null;
    isStreaming: boolean;
    error: string | null;
    chatClient: SSEClient | null;
    sceneList: SceneResponse | null;
}

export interface ChatActions {
    addMessage: (message: ChatMessage) => void;
    addRolePlayMessage: (message: ChatMessage) => void;
    setInput: (input: string) => void;
    startChat: (message: string) => Promise<void>;
    startRolePlayChat: (message: string, presetId: string) => Promise<void>;
    stopChat: () => void;
    clearChat: () => void;
    setText: (text: string) => void;
    setGrammarPolishResponse: (response: grammarPolishResponse) => void;
    generateGrammarPolish: (text: string) => Promise<void>;
    getSceneList: () => Promise<void>;
}

export const useChatStore = create<ChatState & ChatActions>()(
    immer((set, get) => ({
        messages: [],
        input: "",
        text: "",
        grammarPolishResult: null,
        isStreaming: false,
        error: null,
        chatClient: null,
        sceneList: [],
        addMessage: (message) =>
            set((state) => {
                state.messages.push(message);
            }),
        addRolePlayMessage: (message) =>
            set((state) => {
                state.messages.push(message);
            }),
        setInput: (input) =>
            set((state) => {
                state.input = input;
            }),
        startChat: async (message) => {
            const { addMessage, setInput, stopChat } = get();
            const now = Date.now();
            const userMessage: ChatMessage = {
                id: `${now}-user`,
                role: "user",
                content: message,
                timestamp: now,
            };
            addMessage(userMessage);
            setInput("");
            set({ isStreaming: true, error: null });
            const assistantMessageId = `${now}-assistant`;
            const assistantMessage: ChatMessage = {
                id: assistantMessageId,
                role: "assistant",
                content: "",
                timestamp: now,
            };
            addMessage(assistantMessage);
            try {
                const client = await createChatSSE({
                    message,
                    onMessage: (data) => {
                        if (data.token) {
                            set((state) => {
                                const msg = state.messages.find((m) => m.id === assistantMessageId);
                                if (msg) {
                                    if (data.token) {
                                        msg.content += data.token;
                                    }
                                }
                            });
                        }
                    },
                    onClose: () => {
                        set({ isStreaming: false });
                        stopChat();
                    },
                    onError: (error) => {
                        set({ isStreaming: false, error: error.message });
                        stopChat();
                    },
                });
                set({ chatClient: client });
            } catch (error: any) {
                set({ isStreaming: false, error: error.message });
            }
        },
        startRolePlayChat: async (message, presetId) => {
            const { addRolePlayMessage, setInput, stopChat } = get();
            const now = Date.now();
            const userMessage: ChatMessage = {
                id: `${now}-user`,
                role: "user",
                content: message,
                timestamp: now,
            };
            addRolePlayMessage(userMessage);
            setInput("");
            set({ isStreaming: true, error: null });
            const assistantMessageId = `${now}-assistant`;
            const assistantMessage: ChatMessage = {
                id: assistantMessageId,
                role: "assistant",
                content: "",
                timestamp: now,
            };
            addRolePlayMessage(assistantMessage);
            try {
                const client = await createRolePlaySSE({
                    message,
                    presetId,
                    onMessage: (data) => {
                        if (data.token) {
                            set((state) => {
                                const msg = state.messages.find((m) => m.id === assistantMessageId);
                                if (msg) {
                                    if (data.token) {
                                        msg.content += data.token;
                                    }
                                }
                            });
                        }
                    },
                    onClose: () => {
                        set({ isStreaming: false });
                        stopChat();
                    },
                    onError: (error) => {
                        set({ isStreaming: false, error: error.message });
                        stopChat();
                    },
                });
                set({ chatClient: client });
            } catch (error: any) {
                set({ isStreaming: false, error: error.message });
            }
        },
        setText: (text: string) => {
            set({ text });
        },
        setGrammarPolishResponse: (response: grammarPolishResponse) => {
            set({ text: JSON.stringify(response) });
        },
        generateGrammarPolish: async (text: string) => {
            // 设置加载状态
            set({ isStreaming: true, error: null, grammarPolishResult: null });

            try {
                // 使用 axios 发送 POST 请求（API 返回完整 JSON，不是 SSE 流）
                const { default: axiosInstance } = await import('@/services/service');
                const response = await axiosInstance.post('/ai/assistant/polish', { text });

                // 响应拦截器已返回 res.data，所以 response 就是 { code, data: {...} }
                // 因此实际数据在 response.data
                const result = response.data as grammarPolishResponse;
                set({ grammarPolishResult: result, isStreaming: false });
            } catch (error: any) {
                console.error('Grammar polish request failed:', error);
                set({
                    isStreaming: false,
                    error: error.response?.data?.message || error.message || '请求失败'
                });
            }
        },
        stopChat: () => {
            const { chatClient } = get();
            if (chatClient) {
                chatClient.abort();
                set({ chatClient: null, isStreaming: false });
            }
        },
        clearChat: () => {
            set({ messages: [], input: "", isStreaming: false, error: null, chatClient: null });
        },
        getSceneList: async () => {
            try {
                const response = await aiChatApi.aiChat.getSceneList() as unknown as ApiResponse<SceneResponse>;
                if (response.code !== 0) {
                    throw new Error(response.message);
                }
                set((state) => {
                    state.sceneList = response.data;
                    state.error = null;
                })
            } catch (error: any) {
                set((state) => {
                    state.error = error.message;
                })
            }
        },

    }))
);