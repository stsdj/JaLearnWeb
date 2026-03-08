import { useState, useRef, type ChangeEvent, type CompositionEvent } from 'react';

// 定义 Hook 的参数类型
interface UseCompositionSearchProps {
    // 必传：当确定搜索关键词时执行的核心函数
    onSearch: (keyword: string) => void;
    // 可选：初始默认值
    initialValue?: string;
    // 可选：防抖时间
    delay?: number;
}

export function useCompositionSearch({ onSearch, initialValue = '' }: UseCompositionSearchProps) {
    const [value, setValue] = useState(initialValue);
    // 使用 useRef 来保持输入法状态，不会触发重渲染
    const isComposing = useRef(false);

    // 1. 开始拼写（输入法开启）
    const handleCompositionStart = () => {
        isComposing.current = true;
    };

    // 2. 结束拼写（选词完成）
    const handleCompositionEnd = (e: CompositionEvent<HTMLInputElement>) => {
        isComposing.current = false;
        const newValue = e.currentTarget.value;
        setValue(newValue);
        // 拼写结束时，立即触发搜索
        onSearch(newValue);
    };

    // 3. 输入框内容变化
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setValue(newValue);

        // 只有在“非拼写”状态下，才直接触发搜索
        // (输入英文，或者删除字符时)
        if (!isComposing.current) {
            onSearch(newValue);
        }
    };

    // 返回：可以在组件里解构出来用的东西
    return {
        value,
        setValue, // 允许外部手动清空或修改
        // 直接通过 {...inputProps} 扔给 Input 组件
        inputProps: {
            value,
            onChange: handleChange,
            onCompositionStart: handleCompositionStart,
            onCompositionEnd: handleCompositionEnd,
        }
    };
}