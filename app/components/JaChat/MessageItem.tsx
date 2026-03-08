import React, { useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useChatStore } from '@/store/chatStore';
import type { ChatMessage } from '@/store/chatStore';
import { useShallow } from 'zustand/react/shallow';
import { marked } from 'marked';

interface MessageItemProps {
    message: ChatMessage;
}

export default function MessageItem({ message }: MessageItemProps) {
    const isUser = message.role === 'user';
    const { isStreaming, messages } = useChatStore(useShallow((state) => ({
        isStreaming: state.isStreaming,
        messages: state.messages,
    })));

    // Parse markdown content
    const htmlContent = useMemo(() => {
        return marked.parse(message.content || '');
    }, [message.content]);

    if (isUser) {
        return (
            <div className="flex justify-end mb-6">
                <div className="message-bubble-user">
                    {message.content}
                </div>
                <Avatar className="ml-3 w-10 h-10">
                    <AvatarFallback className="bg-green-100 text-green-600">U</AvatarFallback>
                </Avatar>
            </div>
        );
    }

    // 机器人消息
    const isLastMessage = messages[messages.length - 1]?.id === message.id;
    const showLoading = isStreaming && isLastMessage && !message.content;

    return (
        <div className="bot-message-container">
            <Avatar className="bot-avatar shrink-0">
                <AvatarImage src="/bot-avatar.png" alt="AI" />
                <AvatarFallback className="bg-blue-600 text-white">AI</AvatarFallback>
            </Avatar>

            {showLoading ? (
                <div className="flex items-center h-10 p-2 bg-white rounded-lg">
                    <span className="flex gap-1">
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-0"></span>
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></span>
                    </span>
                </div>
            ) : (
                <div className="relative w-full">
                    <Card className=" border-none shadow-sm pb-6">
                        <CardContent className="">
                            <div className="whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: htmlContent as string }} />
                        </CardContent>
                    </Card>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="absolute right-1 mt-1 text-gray-400 hover:text-gray-600 gap-1 h-6 px-2"
                        onClick={() => {
                            if (message.content) {
                                navigator.clipboard.writeText(message.content);
                            }
                        }}
                    >
                    </Button>
                </div>
            )}

        </div>
    );
};
