import React from 'react';
import { Button } from '~/components/ui/button';

interface ChatHeaderProps {
    sceneName: string;
    onSwitchScene?: () => void;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ sceneName, onSwitchScene }) => {
    return (
        <header className="roleplay-header">
            <h1 className="roleplay-header__title">{sceneName}</h1>
            <Button
                className="roleplay-header__switch-btn"
                onClick={onSwitchScene}
            >
                切换场景
            </Button>
        </header>
    );
};

export default ChatHeader;
