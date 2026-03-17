import type { DrumPattern } from '@/types/playback';

// 16-step patterns (16th notes in one bar of 4/4)
// true = hit, false = rest

export const DRUM_PATTERNS: DrumPattern[] = [
  {
    name: 'basic',
    label: 'Basic',
    steps: 16,
    tracks: {
      kick:  [true,false,false,false, false,false,false,false, true,false,false,false, false,false,false,false],
      snare: [false,false,false,false, true,false,false,false, false,false,false,false, true,false,false,false],
      hihat: [true,false,true,false, true,false,true,false, true,false,true,false, true,false,true,false],
    },
  },
  {
    name: 'rock',
    label: 'Rock',
    steps: 16,
    tracks: {
      kick:  [true,false,false,false, false,false,false,false, true,false,true,false, false,false,false,false],
      snare: [false,false,false,false, true,false,false,false, false,false,false,false, true,false,false,false],
      hihat: [true,false,true,false, true,false,true,false, true,false,true,false, true,false,true,false],
    },
  },
  {
    name: 'hiphop',
    label: 'Hip-Hop',
    steps: 16,
    tracks: {
      kick:  [true,false,false,false, false,false,false,true, false,false,true,false, false,false,false,false],
      snare: [false,false,false,false, true,false,false,false, false,false,false,false, true,false,false,true],
      hihat: [true,true,true,true, true,true,true,true, true,true,true,true, true,true,true,true],
    },
  },
  {
    name: 'trap',
    label: 'Trap',
    steps: 16,
    tracks: {
      kick:  [true,false,false,false, false,false,false,false, true,false,false,true, false,false,false,false],
      snare: [false,false,false,false, true,false,false,false, false,false,false,false, true,false,false,false],
      hihat: [true,true,true,true, true,true,true,true, true,true,true,true, true,true,true,true],
      openhat: [false,false,false,false, false,false,false,false, false,false,false,false, false,false,true,false],
    },
  },
  {
    name: 'bossa',
    label: 'Bossa Nova',
    steps: 16,
    tracks: {
      kick:  [true,false,false,false, false,false,true,false, false,false,true,false, false,false,false,false],
      snare: [false,false,false,false, false,false,false,false, false,false,false,false, false,false,false,false],
      hihat: [true,false,true,false, true,false,true,false, true,false,true,false, true,false,true,false],
    },
  },
  {
    name: 'waltz',
    label: 'Waltz',
    steps: 12,
    tracks: {
      kick:  [true,false,false,false, false,false,false,false, false,false,false,false],
      snare: [false,false,false,false, true,false,false,false, true,false,false,false],
      hihat: [true,false,true,false, true,false,true,false, true,false,true,false],
    },
  },
  {
    name: 'shuffle',
    label: 'Shuffle',
    steps: 12,
    tracks: {
      kick:  [true,false,false,false, false,false,true,false, false,false,false,false],
      snare: [false,false,false,true, false,false,false,false, false,true,false,false],
      hihat: [true,false,true,true, false,true,true,false, true,true,false,true],
    },
  },
];
