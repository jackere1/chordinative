import type { VoicingMode } from '@/types/playback';

export interface VoicedChord {
  notes: number[];
  onsets: number[];
}

export function applyVoicing(
  notes: number[],
  voicing: VoicingMode,
  duration: number,
): VoicedChord {
  if (notes.length === 0) return { notes: [], onsets: [] };

  switch (voicing) {
    case 'block':
      return {
        notes,
        onsets: notes.map(() => 0),
      };

    case 'arp-up': {
      const sorted = [...notes].sort((a, b) => a - b);
      const step = duration / sorted.length;
      return {
        notes: sorted,
        onsets: sorted.map((_, i) => i * step),
      };
    }

    case 'arp-down': {
      const sorted = [...notes].sort((a, b) => b - a);
      const step = duration / sorted.length;
      return {
        notes: sorted,
        onsets: sorted.map((_, i) => i * step),
      };
    }

    case 'arp-wave': {
      const sorted = [...notes].sort((a, b) => a - b);
      const wave = [...sorted, ...sorted.slice(1, -1).reverse()];
      const step = duration / wave.length;
      return {
        notes: wave,
        onsets: wave.map((_, i) => i * step),
      };
    }

    case 'strum': {
      const sorted = [...notes].sort((a, b) => a - b);
      const strumDelay = 0.03;
      return {
        notes: sorted,
        onsets: sorted.map((_, i) => i * strumDelay),
      };
    }

    case 'spread': {
      const sorted = [...notes].sort((a, b) => a - b);
      const spread = [sorted[0]! - 12, ...sorted.slice(1), sorted[sorted.length - 1]! + 12];
      return {
        notes: spread,
        onsets: spread.map(() => 0),
      };
    }
  }
}
