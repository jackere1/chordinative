import type { ReactNode } from 'react';
import styles from './AppShell.module.css';

interface AppShellProps {
  header: ReactNode;
  genres: ReactNode;
  timeline: ReactNode;
  chordPicker: ReactNode;
  soundPanel: ReactNode;
  transport: ReactNode;
  theory: ReactNode;
}

export function AppShell({
  header,
  genres,
  timeline,
  chordPicker,
  soundPanel,
  transport,
  theory,
}: AppShellProps) {
  return (
    <div className={styles.shell}>
      {header}
      <div className={styles.main}>
        {genres}
        {timeline}
        <div className={styles.workspace}>
          {chordPicker}
          {soundPanel}
        </div>
      </div>
      {theory}
      {transport}
    </div>
  );
}
