import { AppShell } from '@/components/layout/AppShell';
import { Header } from '@/components/layout/Header';
import { GenrePanel } from '@/components/genres/GenrePanel';
import { ProgressionTimeline } from '@/components/progression/ProgressionTimeline';
import { ChordPicker } from '@/components/chordPicker/ChordPicker';
import { SoundPanel } from '@/components/sound/SoundPanel';
import { TransportBar } from '@/components/transport/TransportBar';
import { TheoryGuide } from '@/components/theory/TheoryGuide';
import { useAudioEngine } from '@/hooks/useAudioEngine';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';

export default function App() {
  useAudioEngine();
  useKeyboardShortcuts();

  return (
    <AppShell
      header={<Header />}
      genres={<GenrePanel />}
      timeline={<ProgressionTimeline />}
      chordPicker={<ChordPicker />}
      soundPanel={<SoundPanel />}
      transport={<TransportBar />}
      theory={<TheoryGuide />}
    />
  );
}
