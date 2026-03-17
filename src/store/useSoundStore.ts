import { create } from 'zustand';
import type { VoicingMode, BassMode, DrumPatternName } from '@/types/playback';

interface SoundState {
  voicing: VoicingMode;
  bassMode: BassMode;
  drumPattern: DrumPatternName;
  volumes: {
    master: number;
    chord: number;
    bass: number;
    drums: number;
  };
  setVoicing: (v: VoicingMode) => void;
  setBassMode: (b: BassMode) => void;
  setDrumPattern: (d: DrumPatternName) => void;
  setVolume: (channel: keyof SoundState['volumes'], value: number) => void;
}

export const useSoundStore = create<SoundState>((set) => ({
  voicing: 'block',
  bassMode: 'root',
  drumPattern: 'basic',
  volumes: {
    master: 0.7,
    chord: 0.5,
    bass: 0.6,
    drums: 0.5,
  },

  setVoicing: (voicing) => set({ voicing }),
  setBassMode: (bassMode) => set({ bassMode }),
  setDrumPattern: (drumPattern) => set({ drumPattern }),
  setVolume: (channel, value) =>
    set((state) => ({
      volumes: { ...state.volumes, [channel]: value },
    })),
}));
