import { AppShell } from '@/components/layout/AppShell';
import { GenrePanel } from '@/components/genres/GenrePanel';
import { ProgressionTimeline } from '@/components/progression/ProgressionTimeline';
import { ChordPicker } from '@/components/chordPicker/ChordPicker';
import { SoundPanel } from '@/components/sound/SoundPanel';
import { FavoritesPanel } from '@/components/favorites/FavoritesPanel';
import { TransportBar } from '@/components/transport/TransportBar';
import { TheoryGuide } from '@/components/theory/TheoryGuide';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';

export function PracticePage() {
  useKeyboardShortcuts();

  return (
    <AppShell
      genres={<GenrePanel />}
      timeline={<ProgressionTimeline />}
      chordPicker={<ChordPicker />}
      soundPanel={<SoundPanel />}
      favorites={<FavoritesPanel />}
      transport={<TransportBar />}
      theory={<TheoryGuide />}
    />
  );
}
