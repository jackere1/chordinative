import type { ToneName } from '@/types/playback';

export interface TonePreset {
  name: ToneName;
  label: string;
  oscillators: {
    type: OscillatorType;
    detune: number;
    gainScale: number;
  }[];
  filter: {
    type: BiquadFilterType;
    frequency: number;
    Q: number;
  };
  envelope: {
    attack: number;
    decay: number;
    sustain: number;
    release: number;
  };
}

export const TONE_PRESETS: TonePreset[] = [
  {
    name: 'piano',
    label: 'Piano',
    oscillators: [
      { type: 'triangle', detune: 0, gainScale: 1.0 },
      { type: 'sine', detune: 1, gainScale: 0.5 },
    ],
    filter: { type: 'lowpass', frequency: 3000, Q: 0.7 },
    envelope: { attack: 0.005, decay: 0.3, sustain: 0.2, release: 0.15 },
  },
  {
    name: 'epiano',
    label: 'E.Piano',
    oscillators: [
      { type: 'sine', detune: 0, gainScale: 1.0 },
      { type: 'sine', detune: 700, gainScale: 0.3 },
      { type: 'triangle', detune: -5, gainScale: 0.4 },
    ],
    filter: { type: 'lowpass', frequency: 2500, Q: 1.0 },
    envelope: { attack: 0.005, decay: 0.4, sustain: 0.15, release: 0.2 },
  },
  {
    name: 'organ',
    label: 'Organ',
    oscillators: [
      { type: 'sine', detune: 0, gainScale: 0.8 },
      { type: 'sine', detune: 1200, gainScale: 0.5 },
      { type: 'sine', detune: 1900, gainScale: 0.3 },
    ],
    filter: { type: 'lowpass', frequency: 4000, Q: 0.5 },
    envelope: { attack: 0.02, decay: 0.05, sustain: 0.8, release: 0.05 },
  },
  {
    name: 'synth-pad',
    label: 'Pad',
    oscillators: [
      { type: 'sawtooth', detune: -7, gainScale: 0.5 },
      { type: 'sawtooth', detune: 7, gainScale: 0.5 },
    ],
    filter: { type: 'lowpass', frequency: 1200, Q: 2.0 },
    envelope: { attack: 0.15, decay: 0.3, sustain: 0.6, release: 0.3 },
  },
  {
    name: 'bright',
    label: 'Bright',
    oscillators: [
      { type: 'sawtooth', detune: 0, gainScale: 0.7 },
      { type: 'square', detune: 3, gainScale: 0.3 },
    ],
    filter: { type: 'lowpass', frequency: 5000, Q: 1.5 },
    envelope: { attack: 0.01, decay: 0.1, sustain: 0.4, release: 0.08 },
  },
  {
    name: 'warm',
    label: 'Warm',
    oscillators: [
      { type: 'triangle', detune: -3, gainScale: 0.6 },
      { type: 'sine', detune: 5, gainScale: 0.6 },
    ],
    filter: { type: 'lowpass', frequency: 1800, Q: 0.8 },
    envelope: { attack: 0.03, decay: 0.2, sustain: 0.5, release: 0.15 },
  },
];
