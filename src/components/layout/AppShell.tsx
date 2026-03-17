import type { ReactNode } from 'react';
import styles from './AppShell.module.css';

interface AppShellProps {
  genres: ReactNode;
  timeline: ReactNode;
  chordPicker: ReactNode;
  soundPanel: ReactNode;
  favorites: ReactNode;
  transport: ReactNode;
  theory: ReactNode;
}

export function AppShell({
  genres,
  timeline,
  chordPicker,
  soundPanel,
  favorites,
  transport,
  theory,
}: AppShellProps) {
  return (
    <div className={styles.shell}>
      <div className={styles.main}>
        {genres}
        {timeline}
        <div className={styles.workspace}>
          {chordPicker}
          {soundPanel}
        </div>
        {favorites}
      </div>
      <div className={styles.footer}>
        {theory}
        {transport}
      </div>
    </div>
  );
}
