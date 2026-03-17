import type { VoicingMode } from '@/types/playback';
import { playNote } from './Oscillator';

export function playChord(
  ctx: AudioContext,
  destination: AudioNode,
  notes: number[],
  voicing: VoicingMode,
  startTime: number,
  duration: number,
): void {
  if (notes.length === 0) return;

  switch (voicing) {
    case 'block':
      for (const midi of notes) {
        playNote(ctx, destination, midi, startTime, duration, 'sawtooth');
      }
      break;

    case 'arp-up': {
      const step = duration / notes.length;
      const sorted = [...notes].sort((a, b) => a - b);
      for (let i = 0; i < sorted.length; i++) {
        playNote(ctx, destination, sorted[i]!, startTime + i * step, step, 'sawtooth');
      }
      break;
    }

    case 'arp-down': {
      const step = duration / notes.length;
      const sorted = [...notes].sort((a, b) => b - a);
      for (let i = 0; i < sorted.length; i++) {
        playNote(ctx, destination, sorted[i]!, startTime + i * step, step, 'sawtooth');
      }
      break;
    }

    case 'arp-wave': {
      const sorted = [...notes].sort((a, b) => a - b);
      const wave = [...sorted, ...sorted.slice(1, -1).reverse()];
      const step = duration / wave.length;
      for (let i = 0; i < wave.length; i++) {
        playNote(ctx, destination, wave[i]!, startTime + i * step, step, 'sawtooth');
      }
      break;
    }
  }
}
