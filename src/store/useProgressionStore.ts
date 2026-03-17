import { create } from 'zustand';
import type { ChordDef } from '@/types/music';
import type { ChordSlot } from '@/types/progression';
import type { GenrePreset } from '@/types/genre';
import { presetToSlots } from '@/engine/progressionGenerator';

interface ProgressionState {
  bars: ChordSlot[];
  barCount: number;
  selectedSlot: number | null;
  setChord: (index: number, chord: ChordDef | null) => void;
  setBarCount: (count: number) => void;
  selectSlot: (index: number | null) => void;
  loadPreset: (preset: GenrePreset) => void;
  clear: () => void;
}

function createEmptyBars(count: number): ChordSlot[] {
  return Array.from({ length: count }, () => ({ chord: null, duration: 4 }));
}

export const useProgressionStore = create<ProgressionState>((set) => ({
  bars: createEmptyBars(4),
  barCount: 4,
  selectedSlot: null,

  setChord: (index, chord) =>
    set((state) => {
      const bars = [...state.bars];
      if (bars[index]) {
        bars[index] = { ...bars[index], chord };
      }
      return { bars };
    }),

  setBarCount: (count) =>
    set((state) => {
      const clamped = Math.max(2, Math.min(8, count));
      const bars = [...state.bars];
      while (bars.length < clamped) {
        bars.push({ chord: null, duration: 4 });
      }
      return { bars: bars.slice(0, clamped), barCount: clamped };
    }),

  selectSlot: (index) => set({ selectedSlot: index }),

  loadPreset: (preset) =>
    set(() => {
      const slots = presetToSlots(preset);
      return {
        bars: slots,
        barCount: slots.length,
        selectedSlot: null,
      };
    }),

  clear: () =>
    set((state) => ({
      bars: createEmptyBars(state.barCount),
      selectedSlot: null,
    })),
}));
