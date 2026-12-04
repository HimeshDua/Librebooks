'use client';
import {create} from 'zustand';
import {persist} from 'zustand/middleware';

export type ViewModes = 'GRID' | 'COMPACT';
type ViewModeStore = {
  mode: ViewModes;
  setMode: (mode: ViewModes) => void;
};

export const useViewMode = create<ViewModeStore>()(
  persist(
    set => ({
      mode: 'GRID',
      setMode: mode => set({mode}),
    }),
    {name: 'view-mode'}
  )
);
