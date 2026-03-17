import type { GenrePreset } from '@/types/genre';
import type { ChordSlot } from '@/types/progression';

export function presetToSlots(preset: GenrePreset): ChordSlot[] {
  return preset.progression.map(chord => ({
    chord,
    duration: 4,
  }));
}
