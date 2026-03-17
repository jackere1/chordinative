import type { ChordSlot } from '@/types/progression';
import { useUIStore } from '@/store/useUIStore';
import { useChordPreview } from '@/hooks/useChordPreview';
import { formatChordName } from '@/utils/notation';
import styles from './ChordSlot.module.css';

interface ChordSlotCardProps {
  slot: ChordSlot;
  index: number;
  isSelected: boolean;
  isActive: boolean;
  onClick: () => void;
}

export function ChordSlotCard({ slot, index, isSelected, isActive, onClick }: ChordSlotCardProps) {
  const notation = useUIStore((s) => s.notation);
  const preview = useChordPreview();

  const handleClick = () => {
    if (slot.chord) {
      preview(slot.chord.root, slot.chord.type);
    }
    onClick();
  };

  const classes = [
    styles.slot,
    isSelected && styles.selected,
    isActive && styles.active,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} onClick={handleClick}>
      <span className={styles.barNumber}>{index + 1}</span>
      {slot.chord ? (
        <>
          <span className={styles.chordName}>
            {formatChordName(slot.chord.root, slot.chord.type, notation)}
          </span>
          <span className={styles.chordType}>{slot.chord.type}</span>
        </>
      ) : (
        <span className={styles.empty}>+</span>
      )}
    </div>
  );
}
