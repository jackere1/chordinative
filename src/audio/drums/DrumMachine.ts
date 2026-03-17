import type { DrumPattern } from '@/types/playback';
import { playKick, playSnare, playHihat } from './DrumSounds';

export function scheduleDrumBar(
  ctx: AudioContext,
  destination: AudioNode,
  pattern: DrumPattern,
  startTime: number,
  barDuration: number,
): void {
  const stepDuration = barDuration / pattern.steps;

  for (let i = 0; i < pattern.steps; i++) {
    const t = startTime + i * stepDuration;

    if (pattern.tracks.kick[i]) {
      playKick(ctx, destination, t);
    }
    if (pattern.tracks.snare[i]) {
      playSnare(ctx, destination, t);
    }
    if (pattern.tracks.hihat[i]) {
      playHihat(ctx, destination, t, false);
    }
    if (pattern.tracks.openhat?.[i]) {
      playHihat(ctx, destination, t, true);
    }
  }
}
