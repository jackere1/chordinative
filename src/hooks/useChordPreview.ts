import { useCallback } from 'react';
import { AudioEngine } from '@/audio/AudioEngine';
import { playChord } from '@/audio/synth/ChordSynth';
import { buildChord } from '@/engine/chordBuilder';
import { TONE_PRESETS } from '@/constants/tones';
import { useSoundStore } from '@/store/useSoundStore';
import type { NoteName, ChordTypeName } from '@/types/music';

export function useChordPreview() {
  const preview = useCallback((root: NoteName, type: ChordTypeName) => {
    const engine = AudioEngine.getInstance();
    engine.resume();
    const notes = buildChord(root, type);
    const { voicing, tone } = useSoundStore.getState();
    const tonePreset = TONE_PRESETS.find(t => t.name === tone) ?? TONE_PRESETS[0]!;
    playChord(engine.ctx, engine.chordGain, notes, voicing, engine.currentTime + 0.01, 0.8, tonePreset);
  }, []);

  return preview;
}
