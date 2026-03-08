import React, { useMemo } from 'react';
import { Card } from '~/components/ui/card';
import { Avatar, AvatarFallback } from '~/components/ui/avatar';
import { Store, User } from 'lucide-react';
import { marked } from 'marked';

export interface MessageItemProps {
    type: 'ai' | 'user';
    japaneseText: string;
    chineseTranslation?: string;
    showLoading?: boolean;
}

const MessageItem: React.FC<MessageItemProps> = ({
    type,
    japaneseText,
    chineseTranslation,
    showLoading
}) => {
    const isAI = type === 'ai';

    const japaneseHtml = useMemo(() => {
        return marked.parse(japaneseText || '');
    }, [japaneseText]);

    const chineseHtml = useMemo(() => {
        return marked.parse(chineseTranslation || '');
    }, [chineseTranslation]);

    return (
        <div className={`message-item message-item--${type}`}>
            {isAI && (
                <Avatar className="message-item__avatar message-item__avatar--ai">
                    <AvatarFallback className="message-item__avatar-fallback--ai">
                        <Store size={20} />
                    </AvatarFallback>
                </Avatar>
            )}

            {showLoading ? (
                <div className="flex items-center h-10 p-2 bg-white rounded-lg border border-gray-200 shadow-sm">
                    <span className="flex gap-1">
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-0"></span>
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></span>
                    </span>
                </div>
            ) : (
                <Card className={`message-item__bubble message-item__bubble--${type}`}>
                    <p className="message-item__japanese" dangerouslySetInnerHTML={{ __html: japaneseHtml as string }} />
                    {chineseTranslation && (
                        <p className="message-item__chinese" dangerouslySetInnerHTML={{ __html: chineseHtml as string }} />
                    )}
                </Card>
            )}

            {!isAI && (
                <Avatar className="message-item__avatar message-item__avatar--user">
                    <AvatarFallback className="message-item__avatar-fallback--user">
                        <User size={16} />
                    </AvatarFallback>
                </Avatar>
            )}
        </div>
    );
};

export default MessageItem;
