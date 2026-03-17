import type { ChordType } from '@/types/music';

export const CHORD_TYPES: ChordType[] = [
  { name: 'Major',  symbol: '',      intervals: [0, 4, 7],       formula: '1 – 3 – 5' },
  { name: 'Minor',  symbol: 'm',     intervals: [0, 3, 7],       formula: '1 – b3 – 5' },
  { name: '7th',    symbol: '7',     intervals: [0, 4, 7, 10],   formula: '1 – 3 – 5 – b7' },
  { name: 'Maj7',   symbol: 'maj7',  intervals: [0, 4, 7, 11],   formula: '1 – 3 – 5 – 7' },
  { name: 'Min7',   symbol: 'm7',    intervals: [0, 3, 7, 10],   formula: '1 – b3 – 5 – b7' },
  { name: 'Sus4',   symbol: 'sus4',  intervals: [0, 5, 7],       formula: '1 – 4 – 5' },
  { name: 'Sus2',   symbol: 'sus2',  intervals: [0, 2, 7],       formula: '1 – 2 – 5' },
  { name: 'Dim',    symbol: 'dim',   intervals: [0, 3, 6],       formula: '1 – b3 – b5' },
  { name: 'Aug',    symbol: 'aug',   intervals: [0, 4, 8],       formula: '1 – 3 – #5' },
  { name: 'Add9',   symbol: 'add9',  intervals: [0, 4, 7, 14],   formula: '1 – 3 – 5 – 9' },
  { name: '6th',    symbol: '6',     intervals: [0, 4, 7, 9],    formula: '1 – 3 – 5 – 6' },
  { name: 'Min6',   symbol: 'm6',    intervals: [0, 3, 7, 9],    formula: '1 – b3 – 5 – 6' },
];
