import type { VoicingMode } from '@/types/playback';
import { TONE_PRESETS, type TonePreset } from '@/constants/tones';
import { playTonedNote } from './Oscillator';

const DEFAULT_TONE = TONE_PRESETS[0]!;

export function playChord(
  ctx: AudioContext,
  destination: AudioNode,
  notes: number[],
  voicing: VoicingMode,
  startTime: number,
  duration: number,
  tone: TonePreset = DEFAULT_TONE,
): void {
  if (notes.length === 0) return;

  const play = (midi: number, t: number, dur: number) =>
    playTonedNote(ctx, destination, midi, t, dur, tone);

  switch (voicing) {
    case 'block':
      for (const midi of notes) {
        play(midi, startTime, duration);
      }
      break;

    case 'arp-up': {
      const step = duration / notes.length;
      const sorted = [...notes].sort((a, b) => a - b);
      for (let i = 0; i < sorted.length; i++) {
        play(sorted[i]!, startTime + i * step, step);
      }
      break;
    }

    case 'arp-down': {
      const step = duration / notes.length;
      const sorted = [...notes].sort((a, b) => b - a);
      for (let i = 0; i < sorted.length; i++) {
        play(sorted[i]!, startTime + i * step, step);
      }
      break;
    }

    case 'arp-wave': {
      const sorted = [...notes].sort((a, b) => a - b);
      const wave = [...sorted, ...sorted.slice(1, -1).reverse()];
      const step = duration / wave.length;
      for (let i = 0; i < wave.length; i++) {
        play(wave[i]!, startTime + i * step, step);
      }
      break;
    }

    case 'strum': {
      // Guitar-like: slight cascade (30ms between notes), all ring for full duration
      const sorted = [...notes].sort((a, b) => a - b);
      const strumDelay = 0.03;
      for (let i = 0; i < sorted.length; i++) {
        const offset = i * strumDelay;
        play(sorted[i]!, startTime + offset, duration - offset);
      }
      break;
    }

    case 'spread': {
      // Wider voicing: root dropped an octave, top note doubled an octave up
      const sorted = [...notes].sort((a, b) => a - b);
      // Root an octave lower
      play(sorted[0]! - 12, startTime, duration);
      // Middle notes as-is
      for (let i = 1; i < sorted.length; i++) {
        play(sorted[i]!, startTime, duration);
      }
      // Top note doubled an octave higher
      play(sorted[sorted.length - 1]! + 12, startTime, duration);
      break;
    }
  }
}
