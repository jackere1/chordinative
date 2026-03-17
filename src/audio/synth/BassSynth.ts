import type { BassMode } from '@/types/playback';
import { playNote } from './Oscillator';

export function playBassLine(
  ctx: AudioContext,
  destination: AudioNode,
  rootMidi: number,
  bassMode: BassMode,
  startTime: number,
  barDuration: number,
): void {
  if (bassMode === 'off') return;

  // Bass plays one octave below chord root
  const bass = rootMidi - 12;

  const envelope = { attack: 0.01, decay: 0.05, sustain: 0.6, release: 0.05 };

  switch (bassMode) {
    case 'root':
      playNote(ctx, destination, bass, startTime, barDuration * 0.95, 'triangle', envelope);
      break;

    case 'pulse': {
      const step = barDuration / 4;
      for (let i = 0; i < 4; i++) {
        playNote(ctx, destination, bass, startTime + i * step, step * 0.8, 'triangle', envelope);
      }
      break;
    }

    case 'walking': {
      const step = barDuration / 4;
      const walkNotes = [bass, bass + 4, bass + 7, bass + 5];
      for (let i = 0; i < 4; i++) {
        playNote(ctx, destination, walkNotes[i]!, startTime + i * step, step * 0.8, 'triangle', envelope);
      }
      break;
    }

    case 'octave': {
      const step = barDuration / 4;
      for (let i = 0; i < 4; i++) {
        const note = i % 2 === 0 ? bass : bass + 12;
        playNote(ctx, destination, note, startTime + i * step, step * 0.8, 'triangle', envelope);
      }
      break;
    }

    case 'arpeggio': {
      // Plays chord tones: root, 3rd, 5th, octave as a bass line
      const step = barDuration / 4;
      const arpNotes = [bass, bass + 4, bass + 7, bass + 12];
      for (let i = 0; i < 4; i++) {
        playNote(ctx, destination, arpNotes[i]!, startTime + i * step, step * 0.8, 'triangle', envelope);
      }
      break;
    }

    case 'syncopated': {
      // Offbeat hits: rest-hit-rest-hit pattern with a pickup note
      const step = barDuration / 8;
      // Hits on: beat 1, the "and" of 2, beat 3, the "and" of 4
      const hitSteps = [0, 3, 4, 7];
      for (const s of hitSteps) {
        playNote(ctx, destination, bass, startTime + s * step, step * 0.8, 'triangle', envelope);
      }
      break;
    }
  }
}
