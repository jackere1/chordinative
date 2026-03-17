import { useState, type ReactNode } from 'react';
import styles from './Panel.module.css';

interface PanelProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  collapsible?: boolean;
}

export function Panel({ title, children, defaultOpen = true, collapsible = true }: PanelProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={styles.panel}>
      <div
        className={styles.header}
        onClick={() => collapsible && setOpen(!open)}
      >
        <span>{title}</span>
        {collapsible && (
          <span className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}>
            ▾
          </span>
        )}
      </div>
      {open && <div className={styles.body}>{children}</div>}
    </div>
  );
}
