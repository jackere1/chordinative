import type { DrumPattern } from '@/types/playback';
import { playKick, playSnare, playHihat } from './DrumSounds';

/**
 * Swing shifts every odd-numbered step (offbeats) later in time.
 * swing=0 means straight timing, swing=100 means maximum shuffle
 * (the offbeat moves ~66% of the way toward the next on-beat).
 */
export function scheduleDrumBar(
  ctx: AudioContext,
  destination: AudioNode,
  pattern: DrumPattern,
  startTime: number,
  barDuration: number,
  swing = 0,
): void {
  const stepDuration = barDuration / pattern.steps;
  // swing amount: 0 = no shift, 1 = shift offbeat by 66% of a step
  const swingAmount = (swing / 100) * 0.66;

  for (let i = 0; i < pattern.steps; i++) {
    // Odd steps are the offbeats — delay them by swingAmount * stepDuration
    const swingOffset = i % 2 === 1 ? swingAmount * stepDuration : 0;
    const t = startTime + i * stepDuration + swingOffset;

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
