import React from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import MessageItem from './MessageItem';
import { useChatStore } from '@/store/chatStore';
import { useShallow } from 'zustand/react/shallow';


export default function MessageList() {
    const { messages } = useChatStore(useShallow((state) => ({
        messages: state.messages
    })));
    const [currentTime, setCurrentTime] = React.useState("");

    React.useEffect(() => {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        setCurrentTime(`${hours}:${minutes}`);
    }, []);

    return (
        <ScrollArea className="flex-1 w-full relative">
            <div className="message-list">
                <div className="text-center text-xs text-gray-400 mb-6">
                    今天 {currentTime} · 你的专属日语 AI 助手已就绪
                </div>

                {messages.map((msg) => (
                    <MessageItem key={msg.id} message={msg} />
                ))}
            </div>
        </ScrollArea>
    );
};

