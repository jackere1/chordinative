import { create } from 'zustand';

interface PlaybackState {
  isPlaying: boolean;
  bpm: number;
  currentBar: number;
  currentBeat: number;
  play: () => void;
  stop: () => void;
  setBpm: (bpm: number) => void;
  setPosition: (bar: number, beat: number) => void;
}

export const usePlaybackStore = create<PlaybackState>((set) => ({
  isPlaying: false,
  bpm: 120,
  currentBar: 0,
  currentBeat: 0,

  play: () => set({ isPlaying: true }),
  stop: () => set({ isPlaying: false, currentBar: 0, currentBeat: 0 }),
  setBpm: (bpm) => set({ bpm: Math.max(50, Math.min(180, bpm)) }),
  setPosition: (bar, beat) => set({ currentBar: bar, currentBeat: beat }),
}));
