import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer'
interface State {
  count: number;
  isLoading: boolean;
  isFetching: boolean;
}

type Action = {
  showLoading: Fn;
  hideLoading: Fn;
  showProgress: Fn;
  hideProgress: Fn;
};

export const useLoadingStore = create<State & Action>()(immer(((set) => ({
  count: 0,
  isLoading: false,
  isFetching: false,
  showProgress: () => set({ isFetching: true }),
  hideProgress: () => set({ isFetching: false }),
  showLoading: () => set((state) => { state.count = state.count + 1; state.isLoading = true }),
  hideLoading: () => set((state) => { state.count = state.count - 1; state.isLoading = state.count - 1 > 0 }),
}))))