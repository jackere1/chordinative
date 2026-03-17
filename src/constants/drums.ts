import type { DrumPattern } from '@/types/playback';

// 16-step patterns (16th notes in one bar of 4/4)
// true = hit, false = rest

const F = false;
const T = true;

export const DRUM_PATTERNS: DrumPattern[] = [
  {
    name: 'none',
    label: 'None',
    steps: 16,
    tracks: {
      kick:  [F,F,F,F, F,F,F,F, F,F,F,F, F,F,F,F],
      snare: [F,F,F,F, F,F,F,F, F,F,F,F, F,F,F,F],
      hihat: [F,F,F,F, F,F,F,F, F,F,F,F, F,F,F,F],
    },
  },
  {
    name: 'basic',
    label: 'Basic',
    steps: 16,
    tracks: {
      kick:  [T,F,F,F, F,F,F,F, T,F,F,F, F,F,F,F],
      snare: [F,F,F,F, T,F,F,F, F,F,F,F, T,F,F,F],
      hihat: [T,F,T,F, T,F,T,F, T,F,T,F, T,F,T,F],
    },
  },
  {
    name: 'rock',
    label: 'Rock',
    steps: 16,
    tracks: {
      kick:  [T,F,F,F, F,F,F,F, T,F,T,F, F,F,F,F],
      snare: [F,F,F,F, T,F,F,F, F,F,F,F, T,F,F,F],
      hihat: [T,F,T,F, T,F,T,F, T,F,T,F, T,F,T,F],
    },
  },
  {
    name: 'hiphop',
    label: 'Hip-Hop',
    steps: 16,
    tracks: {
      kick:  [T,F,F,F, F,F,F,T, F,F,T,F, F,F,F,F],
      snare: [F,F,F,F, T,F,F,F, F,F,F,F, T,F,F,T],
      hihat: [T,T,T,T, T,T,T,T, T,T,T,T, T,T,T,T],
    },
  },
  {
    name: 'trap',
    label: 'Trap',
    steps: 16,
    tracks: {
      kick:  [T,F,F,F, F,F,F,F, T,F,F,T, F,F,F,F],
      snare: [F,F,F,F, T,F,F,F, F,F,F,F, T,F,F,F],
      hihat: [T,T,T,T, T,T,T,T, T,T,T,T, T,T,T,T],
      openhat: [F,F,F,F, F,F,F,F, F,F,F,F, F,F,T,F],
    },
  },
  {
    name: 'bossa',
    label: 'Bossa Nova',
    steps: 16,
    tracks: {
      kick:  [T,F,F,F, F,F,T,F, F,F,T,F, F,F,F,F],
      snare: [F,F,F,F, F,F,F,F, F,F,F,F, F,F,F,F],
      hihat: [T,F,T,F, T,F,T,F, T,F,T,F, T,F,T,F],
    },
  },
  {
    name: 'waltz',
    label: 'Waltz',
    steps: 12,
    tracks: {
      kick:  [T,F,F,F, F,F,F,F, F,F,F,F],
      snare: [F,F,F,F, T,F,F,F, T,F,F,F],
      hihat: [T,F,T,F, T,F,T,F, T,F,T,F],
    },
  },
  {
    name: 'shuffle',
    label: 'Shuffle',
    steps: 12,
    tracks: {
      kick:  [T,F,F,F, F,F,T,F, F,F,F,F],
      snare: [F,F,F,T, F,F,F,F, F,T,F,F],
      hihat: [T,F,T,T, F,T,T,F, T,T,F,T],
    },
  },
  {
    name: 'disco',
    label: 'Disco',
    steps: 16,
    tracks: {
      // Four-on-the-floor kick, open hat on offbeats
      kick:  [T,F,F,F, T,F,F,F, T,F,F,F, T,F,F,F],
      snare: [F,F,F,F, T,F,F,F, F,F,F,F, T,F,F,F],
      hihat: [T,F,T,F, T,F,T,F, T,F,T,F, T,F,T,F],
      openhat: [F,F,T,F, F,F,T,F, F,F,T,F, F,F,T,F],
    },
  },
  {
    name: 'reggaeton',
    label: 'Reggaeton',
    steps: 16,
    tracks: {
      // Dembow rhythm: kick on 1 and 3, snare on offbeats
      kick:  [T,F,F,F, F,F,F,T, T,F,F,F, F,F,F,T],
      snare: [F,F,F,T, F,F,F,F, F,F,F,T, F,F,F,F],
      hihat: [T,T,T,T, T,T,T,T, T,T,T,T, T,T,T,T],
    },
  },
  {
    name: 'lofi',
    label: 'Lo-fi',
    steps: 16,
    tracks: {
      // Relaxed, sparse: kick on 1, ghost snare, lazy hats
      kick:  [T,F,F,F, F,F,F,F, F,F,T,F, F,F,F,F],
      snare: [F,F,F,F, T,F,F,F, F,F,F,F, F,F,T,F],
      hihat: [T,F,F,T, F,F,T,F, F,T,F,F, T,F,F,T],
    },
  },
  {
    name: 'afrobeat',
    label: 'Afrobeat',
    steps: 16,
    tracks: {
      // Fela-style: syncopated kick, cross-stick snare, busy hats
      kick:  [T,F,F,F, F,F,T,F, F,F,F,F, T,F,F,F],
      snare: [F,F,F,F, T,F,F,T, F,F,F,F, T,F,F,T],
      hihat: [T,T,T,F, T,T,T,F, T,T,T,F, T,T,T,F],
      openhat: [F,F,F,T, F,F,F,F, F,F,F,T, F,F,F,F],
    },
  },
];
