import { Search, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from "react-router"
import { useCardStore } from "~/store/cardStore";
import { useShallow } from 'zustand/react/shallow';
import { useRef, useEffect } from 'react';

export function HomeSearch() {
    const navigate = useNavigate();
    const { setSearchKeyword, getCardList } = useCardStore(useShallow((state) => ({
        setSearchKeyword: state.setSearchKeyword,
        getCardList: state.getCardList
    })));
    const isComposing = useRef(false);
    const handleCompositionStart = () => {
        isComposing.current = true;
    };
    const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
        isComposing.current = false;
        const value = (e.target as HTMLInputElement).value;
        setSearchKeyword(value);
        setTimeout(() => {
            navigate("/search");
        }, 350);
    }
    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!isComposing.current) {
            const value = e.target.value;
            setSearchKeyword(value);
        }
    }
    useEffect(() => {
        const input = document.querySelector('.home-search-input') as HTMLInputElement;
        input?.focus();
    }, []);
    return (
        <div className="home-search-container group">
            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
                <Search className="size-6" />
            </div>
            <Input
                onChange={handleInput}
                onCompositionStart={handleCompositionStart}
                onCompositionEnd={handleCompositionEnd}
                className="home-search-input h-12 pl-16"
                placeholder="搜索日语词汇、语法或例句..."
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2">
                <Button size="icon" className="size-10 rounded-full shadow-md" onClick={(e) => {
                    getCardList({ keyword: (e.target as HTMLInputElement).value });
                    navigate("/search")
                }}>
                    <ArrowRight className="size-5" />
                </Button>
            </div>
        </div>
    );
}
