import type { Route } from './+types/home';
import {
  HomeSearch,
  HomeStats,
  HomeRecommendations
} from '@/components/home';
import { useLoginStore } from '@/store/useLoginStore';
import { useShallow } from 'zustand/react/shallow';
export function meta(_args: Route.MetaArgs) {
  return [
    { title: 'KanJi 日本语 - 主页' },
    { name: 'description', content: '专业的日语学习平台，提供课程、词汇和语法学习' },
  ];
}

export default function Home() {
  const { user } = useLoginStore(useShallow((state) => ({
    user: state.user,
  })));
  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-20 gap-10">
      {/* Header Section */}
      <div className="flex flex-col items-center w-full h-full gap-8">
        <div className="flex items-center gap-4 text-foreground cursor-default animate-in fade-in zoom-in duration-500">
          <div className="size-16 md:size-20 flex items-center justify-center">
            <img src="/Logo.png" alt="KanJi Logo" className="size-full object-contain" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">KanJi 日本语</h1>
        </div>

        {/* Search Section */}
        <HomeSearch />

        {/* Greeting Section */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center">
          <p className="text-lg md:text-xl font-bold text-muted-foreground">
            你好，{user?.nickname || 'Alex'}！今天也是学习日语的好日子。
          </p>
          {/* <Button variant="secondary" className="font-bold rounded-full bg-primary/10 text-primary hover:text-primary/80 hover:bg-primary/20">
            继续学习
            <Play className="ml-1 size-4 fill-current" />
          </Button> */}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="w-full flex flex-col gap-10">
        <HomeStats />
        <HomeRecommendations />
      </main>
    </div>
  );
}
