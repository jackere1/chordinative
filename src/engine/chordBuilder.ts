import type { NoteName, ChordTypeName } from '@/types/music';
import { CHORD_TYPES } from '@/constants/chords';
import { NOTE_MIDI_BASE } from '@/constants/notes';

const BASE_OCTAVE = 4; // Middle C octave

export function buildChord(root: NoteName, typeName: ChordTypeName, octave = BASE_OCTAVE): number[] {
  const chordType = CHORD_TYPES.find(ct => ct.name === typeName);
  if (!chordType) return [];

  const rootMidi = (octave + 1) * 12 + NOTE_MIDI_BASE[root];
  return chordType.intervals.map(interval => rootMidi + interval);
}

export function getChordName(root: NoteName, typeName: ChordTypeName): string {
  const chordType = CHORD_TYPES.find(ct => ct.name === typeName);
  if (!chordType) return root;
  return `${root}${chordType.symbol}`;
}
