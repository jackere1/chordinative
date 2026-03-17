import { useEffect } from 'react';
import { usePlaybackStore } from '@/store/usePlaybackStore';

export function useKeyboardShortcuts() {
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      // Don't capture when typing in inputs
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      switch (e.code) {
        case 'Space': {
          e.preventDefault();
          const { isPlaying, play, stop } = usePlaybackStore.getState();
          if (isPlaying) stop();
          else play();
          break;
        }
      }
    }

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);
}
