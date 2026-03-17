import type { ChordDef } from './music';
import type { BassMode, VoicingMode, DrumPatternName } from './playback';

export interface GenrePreset {
  name: string;
  icon: string;
  bpm: number;
  progression: ChordDef[];
  voicing: VoicingMode;
  bassMode: BassMode;
  drumPattern: DrumPatternName;
  description: string;
  artist?: string;
}
