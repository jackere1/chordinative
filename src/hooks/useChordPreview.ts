import { useCallback } from 'react';
import { AudioEngine } from '@/audio/AudioEngine';
import { playChord } from '@/audio/synth/ChordSynth';
import { buildChord } from '@/engine/chordBuilder';
import { useSoundStore } from '@/store/useSoundStore';
import type { NoteName, ChordTypeName } from '@/types/music';

export function useChordPreview() {
  const preview = useCallback((root: NoteName, type: ChordTypeName) => {
    const engine = AudioEngine.getInstance();
    engine.resume();
    const notes = buildChord(root, type);
    const voicing = useSoundStore.getState().voicing;
    playChord(engine.ctx, engine.chordGain, notes, voicing, engine.currentTime + 0.01, 0.8);
  }, []);

  return preview;
}
