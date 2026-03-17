import { useEffect, useRef } from 'react';
import { AudioEngine } from '@/audio/AudioEngine';
import { useSoundStore } from '@/store/useSoundStore';

export function useAudioEngine() {
  const engineRef = useRef<AudioEngine | null>(null);

  useEffect(() => {
    engineRef.current = AudioEngine.getInstance();
  }, []);

  // Sync volume changes to gain nodes
  useEffect(() => {
    return useSoundStore.subscribe((state) => {
      const engine = engineRef.current;
      if (!engine) return;
      engine.masterGain.gain.value = state.volumes.master;
      engine.chordGain.gain.value = state.volumes.chord;
      engine.bassGain.gain.value = state.volumes.bass;
      engine.drumGain.gain.value = state.volumes.drums;
    });
  }, []);

  return engineRef;
}
