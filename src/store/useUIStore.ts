import { create } from 'zustand';

type Notation = 'latin' | 'cyrillic';
type TheoryTab = 'formulas' | 'nashville' | 'moves' | 'notemap';

interface UIState {
  notation: Notation;
  theoryOpen: boolean;
  theoryTab: TheoryTab;
  toggleNotation: () => void;
  setTheoryOpen: (open: boolean) => void;
  setTheoryTab: (tab: TheoryTab) => void;
}

export const useUIStore = create<UIState>((set) => ({
  notation: 'latin',
  theoryOpen: false,
  theoryTab: 'formulas',

  toggleNotation: () =>
    set((state) => ({
      notation: state.notation === 'latin' ? 'cyrillic' : 'latin',
    })),

  setTheoryOpen: (theoryOpen) => set({ theoryOpen }),
  setTheoryTab: (theoryTab) => set({ theoryTab }),
}));
