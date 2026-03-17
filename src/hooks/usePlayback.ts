import { useEffect, useRef, useCallback } from 'react';
import { AudioEngine } from '@/audio/AudioEngine';
import { Sequencer } from '@/audio/Sequencer';
import { usePlaybackStore } from '@/store/usePlaybackStore';
import { useProgressionStore } from '@/store/useProgressionStore';
import { useSoundStore } from '@/store/useSoundStore';

export function usePlayback() {
  const sequencerRef = useRef<Sequencer | null>(null);
  const isPlaying = usePlaybackStore((s) => s.isPlaying);

  useEffect(() => {
    sequencerRef.current = new Sequencer(
      () => ({
        bars: useProgressionStore.getState().bars,
        bpm: usePlaybackStore.getState().bpm,
        voicing: useSoundStore.getState().voicing,
        bassMode: useSoundStore.getState().bassMode,
        drumPattern: useSoundStore.getState().drumPattern,
        tone: useSoundStore.getState().tone,
        swing: useSoundStore.getState().swing,
      }),
      (bar, beat) => {
        usePlaybackStore.getState().setPosition(bar, beat);
      },
    );
  }, []);

  useEffect(() => {
    const seq = sequencerRef.current;
    if (!seq) return;

    if (isPlaying) {
      AudioEngine.getInstance().resume();
      seq.start();
    } else {
      seq.stop();
    }
  }, [isPlaying]);

  const toggle = useCallback(() => {
    const { isPlaying, play, stop } = usePlaybackStore.getState();
    if (isPlaying) {
      stop();
    } else {
      play();
    }
  }, []);

  return { toggle };
}
