import { create } from 'zustand';

interface SkeletonState {
    isSkeleton: boolean;
    skeletonType: 'lessons' | 'vocabulary' | 'grammar' | '50yin' | null;
}

interface SkeletonActions {
    showSkeleton: (type?: SkeletonState['skeletonType']) => void;
    hideSkeleton: () => void;
}

export const useSkeletonStore = create<SkeletonState & SkeletonActions>((set) => ({
    isSkeleton: false,
    skeletonType: null,

    showSkeleton: (type = null) => set({ isSkeleton: true, skeletonType: type }),
    hideSkeleton: () => set({ isSkeleton: false, skeletonType: null }),
}));