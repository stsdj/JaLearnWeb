import React from 'react';
import { ScrollArea } from '~/components/ui/scroll-area';
import MessageItem, { type MessageItemProps } from './MessageItem';

export interface Message extends MessageItemProps {
    id: string;
}

interface MessageListProps {
    messages: Message[];
    startTime?: string;
}

const MessageList: React.FC<MessageListProps> = ({ messages, startTime }) => {
    return (
        <ScrollArea className="message-list">
            <div className="message-list__container">
                {startTime && (
                    <div className="message-list__timestamp">
                        对话开始于 {startTime}
                    </div>
                )}

                <div className="message-list__messages">
                    {messages.map((message) => (
                        <MessageItem
                            key={message.id}
                            type={message.type}
                            japaneseText={message.japaneseText}
                            chineseTranslation={message.chineseTranslation}
                            showLoading={message.showLoading}
                        />
                    ))}
                </div>
            </div>
        </ScrollArea>
    );
};

export default MessageList;
