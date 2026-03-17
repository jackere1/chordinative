import type { ChordDef } from './music';

export interface ChordSlot {
  chord: ChordDef | null;
  duration: number;
}

export interface Progression {
  slots: ChordSlot[];
  barCount: number;
}
