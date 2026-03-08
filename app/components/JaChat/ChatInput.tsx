
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SendHorizontal } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useChatStore } from '@/store/chatStore';
import { useShallow } from 'zustand/react/shallow';
import { useEffect } from 'react';

const QUICK_REPLIES = [
    '助词 "は" 和 "が" 的区别',
    '帮我练习 N2 语法',
    '有关樱花的日语单词'
];

export default function ChatInput() {
    const { input, startChat, setInput, addMessage } = useChatStore(useShallow((state) => ({
        input: state.input,
        startChat: state.startChat,
        setInput: state.setInput,
        addMessage: state.addMessage,
    })));

    const handleSend = () => {
        if (!input.trim()) return;
        startChat(input);
        setInput('');
    };

    const onSendMessage = (text: string) => {
        startChat(text);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }

    };
    const sendWelcomeMessage = () => {
        const messages = useChatStore.getState().messages;
        const hasWelcome = messages.some(m => m.id.startsWith('welcome-'));
        if (hasWelcome) return;
        addMessage({
            id: `welcome-${Date.now()}`,
            role: 'assistant',
            content: "ようこそ！日本語学習 AI です。一緒に楽しく日本語を勉強しましょう！中文：欢迎！我是日语学习 AI，让我们一起快乐学日语吧～",
            timestamp: Date.now()
        });
    };
    useEffect(() => {
        sendWelcomeMessage();
    }, []);
    return (
        <div className="chat-input-area" style={{ width: '70%' }}>
            <div className="input-row !flex-col !items-stretch">
                <div className="quick-replies no-scrollbar">
                    {QUICK_REPLIES.map((reply, index) => (
                        <Badge
                            key={reply}
                            variant="outline"
                            className="cursor-pointer bg-white hover:bg-gray-50 text-gray-600 font-normal py-1 px-3 border-gray-200 rounded-full whitespace-nowrap"
                            onClick={() => onSendMessage(reply)}
                        >
                            {index === 0 && <span className="mr-1">🤔</span>}
                            {index === 1 && <span className="mr-1">🎌</span>}
                            {index === 2 && <span className="mr-1">🌸</span>}
                            {reply}
                        </Badge>
                    ))}
                </div>
                <div className="flex items-center w-full gap-3">
                    <Input
                        className="flex-1 text-base placeholder:text-gray-400"
                        placeholder="输入日语问题，例如：如何记忆动词变形？"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <Button
                        className="rounded-full w-10 h-10 p-0 bg-blue-600 hover:bg-blue-700 text-white shrink-0"
                        onClick={handleSend}
                        disabled={!input.trim()}
                    >
                        <SendHorizontal size={18} />
                    </Button>
                </div>
            </div>
        </div>
    );
};
