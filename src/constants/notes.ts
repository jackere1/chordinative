import type { NoteName } from '@/types/music';

export const ROOTS: NoteName[] = [
  'C', 'C#', 'D', 'D#', 'E', 'F',
  'F#', 'G', 'G#', 'A', 'A#', 'B',
];

export const SOLFEGE_MAP: Record<NoteName, string> = {
  'C': 'До',
  'C#': 'До#',
  'D': 'Ре',
  'D#': 'Ре#',
  'E': 'Ми',
  'F': 'Фа',
  'F#': 'Фа#',
  'G': 'Соль',
  'G#': 'Соль#',
  'A': 'Ля',
  'A#': 'Ля#',
  'B': 'Си',
};

export const NOTE_MIDI_BASE: Record<NoteName, number> = {
  'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5,
  'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11,
};
