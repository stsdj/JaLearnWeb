import type { Route } from './+types/search';
import { CardSidebar, CardDetail } from '@/components/search';
import { useCardStore } from '~/store/cardStore';
import { useEffect, useRef } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useLocation } from 'react-router';

export function meta(_args: Route.MetaArgs) {
    return [
        { title: 'KanJi 日语 - 卡片学习' },
        { name: 'description', content: '日语单词与文法卡片学习' },
    ];
}

export default function SearchPage() {
    const location = useLocation();
    const fromPathRef = useRef<string | null>(
        (location.state as { from?: string } | null)?.from || null
    );

    const { resetDetail, getCardList, searchKeyword, setSearchKeyword } = useCardStore(useShallow((state) => ({
        resetDetail: state.resetDetail,
        getCardList: state.getCardList,
        searchKeyword: state.searchKeyword,
        setSearchKeyword: state.setSearchKeyword
    })));

    // 页面卸载时重置选中状态
    useEffect(() => {
        getCardList({ keyword: searchKeyword });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchKeyword]);

    useEffect(() => {
        return () => {
            setSearchKeyword('');
            // 如果是从 note 页面来的，不执行 resetDetail
            if (fromPathRef.current !== '/note') {
                resetDetail();
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (
        <div className="flex flex-col md:flex-row h-screen w-full overflow-hidden bg-background">
            <CardSidebar />
            <CardDetail />
        </div>
    );
}
