import { useProgressionStore } from '@/store/useProgressionStore';
import { usePlaybackStore } from '@/store/usePlaybackStore';
import { ChordSlotCard } from './ChordSlot';
import { Button } from '@/components/shared/Button';
import styles from './ProgressionTimeline.module.css';

export function ProgressionTimeline() {
  const bars = useProgressionStore((s) => s.bars);
  const selectedSlot = useProgressionStore((s) => s.selectedSlot);
  const selectSlot = useProgressionStore((s) => s.selectSlot);
  const clear = useProgressionStore((s) => s.clear);
  const currentBar = usePlaybackStore((s) => s.currentBar);
  const isPlaying = usePlaybackStore((s) => s.isPlaying);

  return (
    <div className={styles.container}>
      <div className={styles.label}>Progression</div>
      <div className={styles.grid}>
        {bars.map((slot, i) => (
          <ChordSlotCard
            key={i}
            slot={slot}
            index={i}
            isSelected={selectedSlot === i}
            isActive={isPlaying && currentBar === i}
            onClick={() => selectSlot(selectedSlot === i ? null : i)}
          />
        ))}
      </div>
      <div className={styles.actions}>
        <Button size="small" variant="ghost" onClick={clear}>
          Clear All
        </Button>
      </div>
    </div>
  );
}
