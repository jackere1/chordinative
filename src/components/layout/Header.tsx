import { useUIStore } from '@/store/useUIStore';
import styles from './Header.module.css';

export function Header() {
  const notation = useUIStore((s) => s.notation);
  const toggleNotation = useUIStore((s) => s.toggleNotation);

  return (
    <header className={styles.header}>
      <div className={styles.logo}>Chordinative</div>
      <div className={styles.controls}>
        <button className={styles.notationToggle} onClick={toggleNotation}>
          {notation === 'latin' ? 'C D E → До Ре Ми' : 'До Ре Ми → C D E'}
        </button>
      </div>
    </header>
  );
}
