import type { NoteName, ChordTypeName } from '@/types/music';
import { SOLFEGE_MAP } from '@/constants/notes';
import { CHORD_TYPES } from '@/constants/chords';

export function formatRoot(root: NoteName, notation: 'latin' | 'cyrillic'): string {
  if (notation === 'latin') return root;
  return SOLFEGE_MAP[root];
}

export function formatChordName(
  root: NoteName,
  type: ChordTypeName,
  notation: 'latin' | 'cyrillic',
): string {
  const rootStr = formatRoot(root, notation);
  const chordType = CHORD_TYPES.find(ct => ct.name === type);
  const symbol = chordType?.symbol ?? '';
  return `${rootStr}${symbol}`;
}
