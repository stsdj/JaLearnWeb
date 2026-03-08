import React, { useState, KeyboardEvent } from 'react';
import { Input } from '~/components/ui/input';
import { Button } from '~/components/ui/button';
import { Send } from 'lucide-react';

interface ChatInputProps {
    onSend: (message: string) => void;
    disabled?: boolean;
    placeholder?: string;
}

const ChatInput: React.FC<ChatInputProps> = ({
    onSend,
    disabled = false,
}) => {
    const [inputValue, setInputValue] = useState('');

    const handleSend = () => {
        if (inputValue.trim() && !disabled) {
            onSend(inputValue.trim());
            setInputValue('');
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="chat-input">
            <Input
                className="chat-input__field flex-1 text-base placeholder:text-gray-400"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="输入对话，比如：先来句普通的请求，すみません、わたし…"
                disabled={disabled}
            />
            <Button
                className="chat-input__send-btn"
                onClick={handleSend}
                disabled={disabled || !inputValue.trim()}
                size="icon"
            >
                <Send size={20} />
            </Button>
        </div>
    );
};

export default ChatInput;
