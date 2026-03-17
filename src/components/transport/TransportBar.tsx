import { usePlaybackStore } from '@/store/usePlaybackStore';
import { useProgressionStore } from '@/store/useProgressionStore';
import { useUIStore } from '@/store/useUIStore';
import { usePlayback } from '@/hooks/usePlayback';
import { Slider } from '@/components/shared/Slider';
import styles from './TransportBar.module.css';

export function TransportBar() {
  const isPlaying = usePlaybackStore((s) => s.isPlaying);
  const bpm = usePlaybackStore((s) => s.bpm);
  const setBpm = usePlaybackStore((s) => s.setBpm);
  const barCount = useProgressionStore((s) => s.barCount);
  const setBarCount = useProgressionStore((s) => s.setBarCount);
  const theoryOpen = useUIStore((s) => s.theoryOpen);
  const setTheoryOpen = useUIStore((s) => s.setTheoryOpen);
  const { toggle } = usePlayback();

  return (
    <div className={styles.transport}>
      <button
        className={`${styles.playBtn} ${isPlaying ? styles.playing : ''}`}
        onClick={toggle}
        title={isPlaying ? 'Stop (Space)' : 'Play (Space)'}
      >
        {isPlaying ? '■' : '▶'}
      </button>

      <div className={styles.bpmSection}>
        <span className={styles.bpmLabel}>BPM</span>
        <Slider value={bpm} min={50} max={180} onChange={setBpm} />
      </div>

      <div className={styles.barSection}>
        <span className={styles.barLabel}>Bars</span>
        <div className={styles.barBtns}>
          <button
            className={styles.barBtn}
            onClick={() => setBarCount(barCount - 1)}
            disabled={barCount <= 2}
          >
            −
          </button>
          <span className={styles.barBtn}>{barCount}</span>
          <button
            className={styles.barBtn}
            onClick={() => setBarCount(barCount + 1)}
            disabled={barCount >= 8}
          >
            +
          </button>
        </div>
      </div>

      <button
        className={styles.theoryBtn}
        onClick={() => setTheoryOpen(!theoryOpen)}
      >
        {theoryOpen ? 'Hide Theory' : 'Theory Guide'}
      </button>
    </div>
  );
}
