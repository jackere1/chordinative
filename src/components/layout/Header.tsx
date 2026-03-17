import { NavLink } from 'react-router-dom';
import { useUIStore } from '@/store/useUIStore';
import styles from './Header.module.css';

export function Header() {
  const notation = useUIStore((s) => s.notation);
  const toggleNotation = useUIStore((s) => s.toggleNotation);

  return (
    <header className={styles.header}>
      <NavLink to="/" className={styles.logo}>Chordinative</NavLink>
      <nav className={styles.nav}>
        <NavLink
          to="/"
          end
          className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navActive : ''}`}
        >
          Practice
        </NavLink>
        <NavLink
          to="/lessons"
          className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navActive : ''}`}
        >
          Lessons
        </NavLink>
      </nav>
      <div className={styles.controls}>
        <button className={styles.notationToggle} onClick={toggleNotation}>
          {notation === 'latin' ? 'C D E → До Ре Ми' : 'До Ре Ми → C D E'}
        </button>
      </div>
    </header>
  );
}
