import type { BassMode } from '@/types/playback';

export interface BassNote {
  midi: number;
  onset: number;
  duration: number;
}

export function generateBassLine(
  rootMidi: number,
  bassMode: BassMode,
  barDuration: number,
): BassNote[] {
  if (bassMode === 'off') return [];

  const bass = rootMidi - 12;

  switch (bassMode) {
    case 'root':
      return [{ midi: bass, onset: 0, duration: barDuration * 0.95 }];

    case 'pulse': {
      const step = barDuration / 4;
      return Array.from({ length: 4 }, (_, i) => ({
        midi: bass,
        onset: i * step,
        duration: step * 0.8,
      }));
    }

    case 'walking': {
      const step = barDuration / 4;
      const walkNotes = [bass, bass + 4, bass + 7, bass + 5];
      return walkNotes.map((midi, i) => ({
        midi,
        onset: i * step,
        duration: step * 0.8,
      }));
    }

    case 'octave': {
      const step = barDuration / 4;
      return Array.from({ length: 4 }, (_, i) => ({
        midi: i % 2 === 0 ? bass : bass + 12,
        onset: i * step,
        duration: step * 0.8,
      }));
    }

    case 'arpeggio': {
      const step = barDuration / 4;
      const arpNotes = [bass, bass + 4, bass + 7, bass + 12];
      return arpNotes.map((midi, i) => ({
        midi,
        onset: i * step,
        duration: step * 0.8,
      }));
    }

    case 'syncopated': {
      const step = barDuration / 8;
      const hitSteps = [0, 3, 4, 7];
      return hitSteps.map((s) => ({
        midi: bass,
        onset: s * step,
        duration: step * 0.8,
      }));
    }
  }
}
