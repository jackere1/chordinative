import { useUIStore } from '@/store/useUIStore';
import { CHORD_TYPES } from '@/constants/chords';
import { NASHVILLE_NUMBERS, COMMON_MOVES, NOTE_MAPPING } from '@/constants/theory';
import styles from './TheoryGuide.module.css';

type Tab = 'formulas' | 'nashville' | 'moves' | 'notemap';

const TABS: { value: Tab; label: string }[] = [
  { value: 'formulas', label: 'Chord Formulas' },
  { value: 'nashville', label: 'Nashville Numbers' },
  { value: 'moves', label: 'Common Moves' },
  { value: 'notemap', label: 'Note Map' },
];

export function TheoryGuide() {
  const theoryOpen = useUIStore((s) => s.theoryOpen);
  const theoryTab = useUIStore((s) => s.theoryTab);
  const setTheoryTab = useUIStore((s) => s.setTheoryTab);

  if (!theoryOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.tabs}>
        {TABS.map((tab) => (
          <button
            key={tab.value}
            className={`${styles.tab} ${theoryTab === tab.value ? styles.tabActive : ''}`}
            onClick={() => setTheoryTab(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className={styles.content}>
        {theoryTab === 'formulas' && <FormulasTab />}
        {theoryTab === 'nashville' && <NashvilleTab />}
        {theoryTab === 'moves' && <MovesTab />}
        {theoryTab === 'notemap' && <NoteMapTab />}
      </div>
    </div>
  );
}

function FormulasTab() {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Chord</th>
          <th>Symbol</th>
          <th>Formula</th>
          <th>Intervals</th>
        </tr>
      </thead>
      <tbody>
        {CHORD_TYPES.map((ct) => (
          <tr key={ct.name}>
            <td>{ct.name}</td>
            <td style={{ fontFamily: 'var(--font-mono)' }}>C{ct.symbol}</td>
            <td style={{ fontFamily: 'var(--font-mono)' }}>{ct.formula}</td>
            <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}>
              [{ct.intervals.join(', ')}]
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function NashvilleTab() {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Number</th>
          <th>Role</th>
          <th>Quality</th>
          <th>Example (Key of C)</th>
        </tr>
      </thead>
      <tbody>
        {NASHVILLE_NUMBERS.map((n) => (
          <tr key={n.number}>
            <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{n.number}</td>
            <td>{n.role}</td>
            <td>{n.quality}</td>
            <td style={{ color: 'var(--color-text-muted)' }}>{n.example}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function MovesTab() {
  return (
    <div>
      {COMMON_MOVES.map((move) => (
        <div key={move.name} className={styles.moveCard}>
          <div className={styles.moveName}>{move.name}</div>
          <div className={styles.moveDesc}>{move.description}</div>
          <div className={styles.moveExample}>{move.example}</div>
          <div className={styles.moveGenres}>{move.genres.join(' / ')}</div>
        </div>
      ))}
    </div>
  );
}

function NoteMapTab() {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Latin (C D E)</th>
          <th>Cyrillic (До Ре Ми)</th>
        </tr>
      </thead>
      <tbody>
        {NOTE_MAPPING.map((n) => (
          <tr key={n.latin}>
            <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: '16px' }}>
              {n.latin}
            </td>
            <td style={{ fontSize: '16px' }}>{n.cyrillic}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
