import { useState, useCallback } from "react";

interface UseTagSelectProps<T> {
    defaultValue?: T | null;
    onSelect?: (value: T | null) => void;
}

export function useTagSelect<T>({ defaultValue = null, onSelect }: UseTagSelectProps<T> = {}) {
    const [selected, setSelected] = useState<T | null>(defaultValue);

    const handleSelect = useCallback((value: T | null) => {
        setSelected(value);
        if (onSelect) {
            onSelect(value);
        }
    }, [onSelect]);

    const reset = useCallback(() => {
        setSelected(null);
        if (onSelect) {
            onSelect(null);
        }
    }, [onSelect]);

    return {
        selected,
        handleSelect,
        reset
    };
}