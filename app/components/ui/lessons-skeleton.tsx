import { Skeleton } from './skeleton';

/**
 * 课程卡片骨架屏
 * 模拟课程卡片的布局结构
 */
export function LessonCardSkeleton() {
    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
            {/* 封面图片骨架 */}
            <Skeleton className="h-40 w-full rounded-none" />

            {/* 内容区域 */}
            <div className="p-6">
                {/* 标签和进度 */}
                <div className="flex items-center justify-between mb-3">
                    <Skeleton className="h-6 w-16 rounded-full" />
                    <Skeleton className="h-4 w-20" />
                </div>

                {/* 标题 */}
                <Skeleton className="h-7 w-3/4 mb-2" />

                {/* 描述 */}
                <Skeleton className="h-4 w-full mb-1" />
                <Skeleton className="h-4 w-5/6 mb-4" />

                {/* 进度条 */}
                <Skeleton className="h-2 w-full rounded-full" />
            </div>
        </div>
    );
}

/**
 * 课程列表骨架屏
 * 渲染多个课程卡片骨架
 */
export function LessonsGridSkeleton({ count = 6 }: { count?: number }) {
    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: count }).map((_, index) => (
                <LessonCardSkeleton key={`skeleton-${index}`} />
            ))}
        </div>
    );
}
