export type NoteName =
  | 'C' | 'C#' | 'D' | 'D#' | 'E' | 'F'
  | 'F#' | 'G' | 'G#' | 'A' | 'A#' | 'B';

export type ChordTypeName =
  | 'Major' | 'Minor' | '7th' | 'Maj7' | 'Min7'
  | 'Sus4' | 'Sus2' | 'Dim' | 'Aug' | 'Add9' | '6th' | 'Min6'
  | 'm7b5' | 'Dim7' | '9th' | '7sus4';

export interface ChordType {
  name: ChordTypeName;
  symbol: string;
  intervals: number[];
  formula: string;
}

export interface ChordDef {
  root: NoteName;
  type: ChordTypeName;
}

export interface ResolvedChord {
  root: number;
  notes: number[];
  name: string;
}
