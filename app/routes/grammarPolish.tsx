
import React, { useState, useMemo } from 'react';
import InputPanel from '@/components/grammarPolish/InputPanel';
import ResultPanel from '@/components/grammarPolish/ResultPanel';
import type { GrammarResult } from '@/components/grammarPolish/ResultPanel';
import '@/styles/modules/grammarPolish.css';
import { useChatStore } from '~/store/chatStore';
import { useShallow } from 'zustand/react/shallow';

export default function GrammarPolish() {

    const [inputText, setInputText] = useState('');

    const {
        grammarPolishResult,
        isStreaming,
        generateGrammarPolish,
        error
    } = useChatStore(useShallow((state) => ({
        grammarPolishResult: state.grammarPolishResult,
        isStreaming: state.isStreaming,
        generateGrammarPolish: state.generateGrammarPolish,
        error: state.error,
    })));

    // 将 store 中的响应格式转换为 ResultPanel 需要的格式
    const result: GrammarResult | null = useMemo(() => {
        if (!grammarPolishResult) return null;

        return {
            original: grammarPolishResult.original,
            polished: grammarPolishResult.polished,
            errors: grammarPolishResult.errors.map((err, index) => ({
                id: index + 1,
                type: '语法错误',
                suggestion: err.correction,
                explanation: `${err.part} → ${err.correction}：${err.explanation}`
            })),
            overallExplanation: grammarPolishResult.overallExplanation
        };
    }, [grammarPolishResult]);

    const handleAnalyze = () => {
        if (!inputText.trim()) return;
        generateGrammarPolish(inputText);
        console.log(result);

    };

    const handleClear = () => {
        setInputText('');
    };

    return (
        <div className="grammar-polish-container">
            <InputPanel
                inputText={inputText}
                setInputText={setInputText}
                onAnalyze={handleAnalyze}
                onClear={handleClear}
                isAnalyzing={isStreaming}
            />
            <ResultPanel
                result={result}
                isLoading={isStreaming}
            />
            {error && (
                <div className="error-message text-red-500 p-4">
                    错误: {error}
                </div>
            )}
        </div>
    );
}