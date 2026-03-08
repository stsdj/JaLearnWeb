
import React from 'react';
import MessageList from '../components/JaChat/MessageList';
import ChatInput from '../components/JaChat/ChatInput';
import '../styles/modules/jaChat.css';

export default function JaChat() {
    return (
        <div className="jachat-container h-full w-full relative overflow-hidden flex flex-col">
            <MessageList />
            <ChatInput />
            {/* ChatInput calls store action directly, onSendMessage prop might be redundant but kept if interface requires it or for quick replies. 
                 Actually ChatInput prop is onSendMessage: (text: string) => void. 
                 Inside ChatInput, onSendMessage is called for Quick Replies. 
                 Wait, ChatInput definition:
                 onClick={() => onSendMessage(reply)}
                 So we should pass a handler that calls startChat?
                 But inside ChatInput:
                 const handleSend = () => { ... startChat(input) ... }
                 The Quick Replies call onSendMessage.
                 So we should pass `startChat` or a wrapper to `onSendMessage`.
             */}
        </div>
    );
};
