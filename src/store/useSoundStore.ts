import { create } from 'zustand';
import type { VoicingMode, BassMode, DrumPatternName, ToneName } from '@/types/playback';

interface SoundState {
  voicing: VoicingMode;
  bassMode: BassMode;
  drumPattern: DrumPatternName;
  tone: ToneName;
  swing: number;
  volumes: {
    master: number;
    chord: number;
    bass: number;
    drums: number;
  };
  setVoicing: (v: VoicingMode) => void;
  setBassMode: (b: BassMode) => void;
  setDrumPattern: (d: DrumPatternName) => void;
  setTone: (t: ToneName) => void;
  setSwing: (s: number) => void;
  setVolume: (channel: keyof SoundState['volumes'], value: number) => void;
}

export const useSoundStore = create<SoundState>((set) => ({
  voicing: 'block',
  bassMode: 'root',
  drumPattern: 'basic',
  tone: 'piano',
  swing: 0,
  volumes: {
    master: 0.7,
    chord: 0.5,
    bass: 0.6,
    drums: 0.5,
  },

  setVoicing: (voicing) => set({ voicing }),
  setBassMode: (bassMode) => set({ bassMode }),
  setDrumPattern: (drumPattern) => set({ drumPattern }),
  setTone: (tone) => set({ tone }),
  setSwing: (swing) => set({ swing: Math.max(0, Math.min(100, swing)) }),
  setVolume: (channel, value) =>
    set((state) => ({
      volumes: { ...state.volumes, [channel]: value },
    })),
}));
