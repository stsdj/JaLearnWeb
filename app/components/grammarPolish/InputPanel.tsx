
import React from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Trash2 } from 'lucide-react';

interface InputPanelProps {
    inputText: string;
    setInputText: (text: string) => void;
    onAnalyze: () => void;
    onClear: () => void;
    isAnalyzing: boolean;
}

const InputPanel: React.FC<InputPanelProps> = ({
    inputText,
    setInputText,
    onAnalyze,
    onClear,
    isAnalyzing
}) => {
    return (
        <div className="left-panel">
            <div className="input-header">
                <div className="input-title">
                    <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                    输入日语原句
                </div>
                <div className="flex gap-2">
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={onClear}
                        disabled={!inputText || isAnalyzing}
                        className="text-gray-500 hover:text-gray-700 bg-gray-100 hover:bg-gray-200"
                    >
                        <Trash2 size={14} className="mr-1" />
                        清空内容
                    </Button>
                    <Button
                        size="sm"
                        onClick={onAnalyze}
                        disabled={!inputText || isAnalyzing}
                        className="bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-all hover:shadow-lg"
                    >
                        {isAnalyzing ? (
                            <>
                                <span className="animate-spin mr-2">⏳</span>
                                分析中...
                            </>
                        ) : (
                            <>
                                <Sparkles size={14} className="mr-1" />
                                开始分析
                            </>
                        )}
                    </Button>
                </div>
            </div>

            <div className="input-area-wrapper">
                <Textarea
                    className="custom-textarea placeholder:text-2xl"
                    placeholder="在这里输入日语..."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                />
            </div>
        </div>
    );
};

export default InputPanel;
