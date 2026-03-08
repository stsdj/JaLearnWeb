import React, { useState, useEffect } from 'react';
import { MessageList, ChatInput } from '~/components/rolePlay';
import type { Message } from '~/components/rolePlay';
import { Tabs, TabsList, TabsTrigger } from '~/components/ui/tabs';
import { useChatStore } from '~/store/chatStore';
import { useShallow } from 'zustand/react/shallow';
import '~/styles/modules/rolePlay.css';

// 模拟初始消息数据 (保留用于测试，实际应从store获取或根据场景加载)
// const initialMessages: Message[] = [
//     {
//         id: '1',
//         type: 'ai',
//         japaneseText: 'いらっしゃいませ！メニューはこちらです。何になさいますか？',
//         chineseTranslation: '欢迎光临！这是菜单。您想点什么？'
//     },
//     {
//         id: '2',
//         type: 'user',
//         japaneseText: 'お勧めは何ですか？'
//     },
//     {
//         id: '3',
//         type: 'ai',
//         japaneseText: '今日はこの「特製ラーメン」が一番人気ですよ。いかがですか？',
//         chineseTranslation: '今天这款"特制拉面"最受欢迎。您觉得怎么样？'
//     }
// ];

const RolePlay: React.FC = () => {
    // Store 钩子 - 直接访问 sceneList 对象，避免每次渲染创建新引用
    const sceneListData = useChatStore(useShallow((state) => state.sceneList));
    const getSceneList = useChatStore(useShallow((state) => state.getSceneList));
    // 引入 chatStore 的 actions 和 messages
    const startRolePlayChat = useChatStore(useShallow((state) => state.startRolePlayChat));
    const storeMessages = useChatStore(useShallow((state) => state.messages));
    const clearChat = useChatStore(useShallow((state) => state.clearChat));
    const isStreaming = useChatStore(useShallow((state) => state.isStreaming));
    const addRolePlayMessage = useChatStore(useShallow((state) => state.addRolePlayMessage));

    // 安全地派生列表
    const scenes = sceneListData ?? [];

    // 组件状态
    const [selectedSceneId, setSelectedSceneId] = useState<string>('');

    // 发送 AI 欢迎消息
    const sendWelcomeMessage = (sceneId: string) => {
        const scene = scenes.find(s => String(s.id) === sceneId);
        if (scene?.scenarioDescription) {
            addRolePlayMessage({
                id: `welcome-${Date.now()}`,
                role: 'assistant',
                content: `关于${scene.scenarioDescription}的场景我已为您准备就绪可随时开始场景对话练习~`,
                timestamp: Date.now()
            });
        }
    };

    // 映射 store messages 到组件需要的格式
    const messages: Message[] = storeMessages.map((msg, index) => {
        const isLast = index === storeMessages.length - 1;
        // 如果正在流式传输，且是最后一条消息（通常是 AI 回复），且内容为空，则显示加载中
        const showLoading = isStreaming && isLast && msg.role === 'assistant' && !msg.content;

        return {
            id: msg.id,
            type: msg.role === 'user' ? 'user' : 'ai',
            japaneseText: msg.content,
            // 暂时没有翻译字段，除非 store 支持
            showLoading
        };
    });

    // 组件挂载时获取场景列表
    useEffect(() => {
        getSceneList();
        return () => {
            clearChat(); // 离开时清空聊天
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // 列表加载后设置默认选中的场景并发送欢迎消息
    useEffect(() => {
        if (scenes.length > 0 && !selectedSceneId) {
            const defaultSceneId = String(scenes[0].id);
            setSelectedSceneId(defaultSceneId);
            sendWelcomeMessage(defaultSceneId);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sceneListData]);

    const handleSceneChange = (value: string) => {
        setSelectedSceneId(value);
        clearChat(); // 切换场景清空聊天
        sendWelcomeMessage(value); // 发送新场景的欢迎消息
    };

    const handleSendMessage = (text: string) => {
        if (!selectedSceneId) return;
        startRolePlayChat(text, selectedSceneId);
    };

    return (
        <div className="roleplay-page flex flex-col">
            <div className="scene-tabs">
                {scenes.length > 0 ? (
                    <Tabs value={selectedSceneId} onValueChange={handleSceneChange} className="w-full">
                        <TabsList className="w-full justify-start overflow-x-auto h-auto p-1 bg-transparent">
                            {scenes.map((scene) => (
                                <TabsTrigger
                                    key={scene.id}
                                    value={String(scene.id)}
                                    className="px-4 py-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-blue-600 rounded-none bg-transparent"
                                >
                                    <div className='flex flex-col'>
                                        {scene.scenarioTitle}
                                        <span className='text-xs text-gray-500'>{scene.scenarioDescription}</span>
                                    </div>
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </Tabs>
                ) : (
                    <div className="p-4 text-center text-gray-500 text-sm">
                        加载场景中...
                    </div>
                )}
            </div>

            <main className="roleplay-main flex-1 overflow-hidden">
                <MessageList
                    messages={messages}
                    startTime="14:30"
                />

                <ChatInput
                    onSend={handleSendMessage}
                />
            </main>
        </div>
    );
};

export default RolePlay;