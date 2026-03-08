import { fetchEventSource } from '@sentool/fetch-event-source';
import axiosInstance from '@/services/service';
/**
 * SSE 消息接口
 */
export interface SSEMessage {
    token?: string;
    sceneUuid?: string;
    type?: string;
    data?: any;
}

/**
 * SSE 配置选项
 */
export interface SSEOptions {
    url: string;
    message: string;
    onMessage?: (data: SSEMessage) => void;
    onOpen?: (response: Response) => void;
    onClose?: () => void;
    onError?: (error: any) => void;
    signal?: AbortSignal;
}

/**
 * SSE 客户端类
 */
export class SSEClient {
    private controller: AbortController | null = null;

    /**
     * 发起 SSE 连接
     */
    async connect(options: SSEOptions): Promise<void> {
        const {
            url,
            message,
            onMessage,
            onOpen,
            onClose,
            onError,
            signal
        } = options;

        // 创建新的 AbortController
        this.controller = new AbortController();

        // 如果传入了外部 signal，监听其状态
        if (signal) {
            signal.addEventListener('abort', () => {
                this.abort();
            });
        }

        // 获取 token
        const token = localStorage.getItem('token');

        try {
            // 先尝试普通 fetch 请求来测试服务器响应
            console.log('Testing server response with fetch...');
            const testResponse = await fetch(url, {
                method: 'GET',
                headers: {
                    'Accept': '*/*',
                    'Cache-Control': 'no-cache',
                    'Connection': 'keep-alive',
                    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
                },
                signal: this.controller.signal
            });

            if (!testResponse.ok) {
                throw new Error(`HTTP ${testResponse.status}: ${testResponse.statusText}`);
            }

            console.log('Server response headers:', testResponse.headers);
            console.log('Content-Type:', testResponse.headers.get('content-type'));

            // 检查是否返回了HTML页面（说明路由配置有问题）
            const contentType = testResponse.headers.get('content-type');
            if (contentType && contentType.includes('text/html')) {
                throw new Error('服务器返回HTML页面而不是API响应，请检查API路由配置或网络连接');
            }

            // 检查是否是真正的 SSE 响应
            if (contentType && contentType.includes('text/event-stream')) {
                console.log('Server supports SSE, using fetchEventSource...');
                // 使用 SSE
                await fetchEventSource(url, {
                    method: 'GET',
                    headers: {
                        'Accept': '*/*',
                        'Cache-Control': 'no-cache',
                        'Connection': 'keep-alive',
                        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
                    },
                    signal: this.controller.signal,
                    openWhenHidden: true,

                    async onopen(response) {
                        if (response.ok) {
                            console.log('SSE Connection opened successfully');
                            onOpen?.(response);
                        } else {
                            throw new Error(`SSE connection failed: ${response.status} ${response.statusText}`);
                        }
                    },

                    async onmessage(event) {
                        console.log('SSE received event:', event);
                        console.log('SSE event.data:', event.data);

                        if (event.data && event.data.trim() !== '') {
                            const messageData: SSEMessage = {
                                token: event.data,
                                type: 'text'
                            };
                            console.log('Sending to onMessage:', messageData);
                            onMessage?.(messageData);
                        }
                    },

                    onclose() {
                        console.log('SSE Connection closed');
                        onClose?.();
                    },

                    onerror(error) {
                        console.error('SSE Connection error:', error);
                        onError?.(error);
                        throw error;
                    }
                });
            } else {
                console.log('Server does not support SSE, reading as text stream...');
                // 服务器不支持 SSE，读取为普通文本
                const text = await testResponse.text();
                console.log('Received text:', text);

                onOpen?.(testResponse);

                // 模拟流式输出，逐字符发送
                for (let i = 0; i < text.length; i++) {
                    if (this.controller.signal.aborted) break;

                    const char = text[i];
                    const messageData: SSEMessage = {
                        token: char,
                        type: 'text'
                    };
                    onMessage?.(messageData);

                    // 添加小延迟模拟流式效果
                    await new Promise(resolve => setTimeout(resolve, 50));
                }

                onClose?.();
            }
        } catch (error) {
            console.error('Connection error:', error);
            onError?.(error);
        }
    }

    /**
     * 发起 POST SSE 连接
     */
    async connectPost(options: {
        url: string;
        body: Record<string, any>;
        onMessage?: (data: SSEMessage) => void;
        onOpen?: (response: Response) => void;
        onClose?: () => void;
        onError?: (error: any) => void;
        signal?: AbortSignal;
    }): Promise<void> {
        const {
            url,
            body,
            onMessage,
            onOpen,
            onClose,
            onError,
            signal
        } = options;

        // 创建新的 AbortController
        this.controller = new AbortController();

        // 如果传入了外部 signal，监听其状态
        if (signal) {
            signal.addEventListener('abort', () => {
                this.abort();
            });
        }

        // 获取 token
        const token = localStorage.getItem('token');

        try {
            console.log('Sending POST request for SSE...');

            await fetchEventSource(url, {
                method: 'POST',
                headers: {
                    'Accept': '*/*',
                    'Content-Type': 'application/json',
                    'Cache-Control': 'no-cache',
                    'Connection': 'keep-alive',
                    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
                },
                body: JSON.stringify(body),
                signal: this.controller.signal,
                openWhenHidden: true,

                async onopen(response: Response) {
                    if (response.ok) {
                        console.log('POST SSE Connection opened successfully');
                        onOpen?.(response);
                    } else {
                        throw new Error(`SSE connection failed: ${response.status} ${response.statusText}`);
                    }
                },

                async onmessage(event: { data: string }) {
                    console.log('POST SSE received event:', event);
                    console.log('POST SSE event.data:', event.data);

                    if (event.data && event.data.trim() !== '') {
                        const messageData: SSEMessage = {
                            token: event.data,
                            type: 'text'
                        };
                        console.log('Sending to onMessage:', messageData);
                        onMessage?.(messageData);
                    }
                },

                onclose() {
                    console.log('POST SSE Connection closed');
                    onClose?.();
                },

                onerror(error: Error) {
                    console.error('POST SSE Connection error:', error);
                    onError?.(error);
                    throw error;
                }
            });
        } catch (error) {
            console.error('POST Connection error:', error);
            onError?.(error);
        }
    }

    /**
     * 中止 SSE 连接
     */
    abort(): void {
        if (this.controller) {
            this.controller.abort();
            this.controller = null;
        }
    }

    /**
     * 检查连接是否活跃
     */
    isConnected(): boolean {
        return this.controller !== null && !this.controller.signal.aborted;
    }
}

/**
 * 创建聊天 SSE 连接的便捷方法
 */
export async function createChatSSE(options: {
    message: string;
    onMessage: (data: SSEMessage) => void;
    onClose?: () => void;
    onError?: (error: any) => void;
    signal?: AbortSignal;
}): Promise<SSEClient> {
    const client = new SSEClient();

    // 使用API工具函数构建URL
    const url = axiosInstance.defaults.baseURL + '/ai/assistant/chat?message=' + encodeURIComponent(options.message);
    await client.connect({
        url: url,
        message: options.message,
        onMessage: options.onMessage,
        onClose: options.onClose,
        onError: options.onError,
        signal: options.signal
    });

    return client;
}

/**
 * 角色扮演对话
 */
export async function createRolePlaySSE(options: {
    message: string;
    presetId: string;
    onMessage: (data: SSEMessage) => void;
    onClose?: () => void;
    onError?: (error: any) => void;
    signal?: AbortSignal;
}): Promise<SSEClient> {
    const client = new SSEClient();

    // 使用API工具函数构建URL
    const url = axiosInstance.defaults.baseURL + '/ai/assistant/situational?message=' + encodeURIComponent(options.message) + '&presetId=' + options.presetId;
    await client.connect({
        url: url,
        message: options.message,
        onMessage: options.onMessage,
        onClose: options.onClose,
        onError: options.onError,
        signal: options.signal
    });

    return client;
}


/**
 * 语法润色
 */

export async function createGrammarPolishSSE(options: {
    text: string;
    onMessage: (data: SSEMessage) => void;
    onClose?: () => void;
    onError?: (error: any) => void;
    signal?: AbortSignal;
}): Promise<SSEClient> {
    const client = new SSEClient();

    // 使用POST方法发送请求
    const url = axiosInstance.defaults.baseURL + '/ai/assistant/polish';
    await client.connectPost({
        url: url,
        body: { text: options.text },
        onMessage: options.onMessage,
        onClose: options.onClose,
        onError: options.onError,
        signal: options.signal
    });

    return client;
}

/**
 * 报告节点接口
 */
export interface ReportNode {
    title: string;
    content?: string;
    children?: ReportNode[];
}

/**
 * 内容生成请求参数
 */
export interface ContentGenerationRequest {
    reportTitle: string;
    contentTitlePath: string[];
    report: ReportNode[];
}


/**
 * 默认导出 SSE 客户端实例
 */
export default new SSEClient();