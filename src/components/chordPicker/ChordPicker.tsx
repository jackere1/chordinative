import { useState } from 'react';
import type { NoteName, ChordTypeName } from '@/types/music';
import { ROOTS } from '@/constants/notes';
import { CHORD_TYPES, CHORD_GROUPS } from '@/constants/chords';
import { useProgressionStore } from '@/store/useProgressionStore';
import { useUIStore } from '@/store/useUIStore';
import { useChordPreview } from '@/hooks/useChordPreview';
import { formatRoot } from '@/utils/notation';
import styles from './ChordPicker.module.css';

export function ChordPicker() {
  const selectedSlot = useProgressionStore((s) => s.selectedSlot);
  const setChord = useProgressionStore((s) => s.setChord);
  const bars = useProgressionStore((s) => s.bars);
  const notation = useUIStore((s) => s.notation);
  const preview = useChordPreview();

  const currentChord = selectedSlot !== null ? bars[selectedSlot]?.chord : null;
  const [selectedRoot, setSelectedRoot] = useState<NoteName>(currentChord?.root ?? 'C');
  const [selectedType, setSelectedType] = useState<ChordTypeName>(currentChord?.type ?? 'Major');

  const handleRootClick = (root: NoteName) => {
    setSelectedRoot(root);
    preview(root, selectedType);
    if (selectedSlot !== null) {
      setChord(selectedSlot, { root, type: selectedType });
    }
  };

  const handleTypeClick = (type: ChordTypeName) => {
    setSelectedType(type);
    preview(selectedRoot, type);
    if (selectedSlot !== null) {
      setChord(selectedSlot, { root: selectedRoot, type });
    }
  };

  return (
    <div className={styles.picker}>
      <div className={styles.label}>Chord Picker</div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>Root</div>
        <div className={styles.rootGrid}>
          {ROOTS.map((root) => (
            <button
              key={root}
              className={`${styles.rootBtn} ${selectedRoot === root ? styles.active : ''}`}
              onClick={() => handleRootClick(root)}
            >
              {formatRoot(root, notation)}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>Type</div>
        {CHORD_GROUPS.map((group) => (
          <div key={group.label} className={styles.typeGroup}>
            <div className={styles.groupLabel}>{group.label}</div>
            <div className={styles.typeGrid}>
              {group.types.map((typeName) => {
                const ct = CHORD_TYPES.find(c => c.name === typeName);
                if (!ct) return null;
                return (
                  <button
                    key={ct.name}
                    className={`${styles.typeBtn} ${selectedType === ct.name ? styles.active : ''}`}
                    onClick={() => handleTypeClick(ct.name)}
                  >
                    {ct.symbol || 'Maj'}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {selectedSlot === null && (
        <div className={styles.hint}>Select a slot in the timeline to assign a chord</div>
      )}
    </div>
  );
}
