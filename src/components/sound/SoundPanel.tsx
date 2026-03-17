import { useSoundStore } from '@/store/useSoundStore';
import type { VoicingMode, BassMode } from '@/types/playback';
import { DRUM_PATTERNS } from '@/constants/drums';
import styles from './SoundPanel.module.css';

const VOICING_OPTIONS: { value: VoicingMode; label: string }[] = [
  { value: 'block', label: 'Block' },
  { value: 'arp-up', label: 'Arp Up' },
  { value: 'arp-down', label: 'Arp Down' },
  { value: 'arp-wave', label: 'Arp Wave' },
];

const BASS_OPTIONS: { value: BassMode; label: string }[] = [
  { value: 'root', label: 'Root' },
  { value: 'pulse', label: 'Pulse' },
  { value: 'walking', label: 'Walking' },
  { value: 'octave', label: 'Octave' },
  { value: 'off', label: 'Off' },
];

export function SoundPanel() {
  const voicing = useSoundStore((s) => s.voicing);
  const bassMode = useSoundStore((s) => s.bassMode);
  const drumPattern = useSoundStore((s) => s.drumPattern);
  const setVoicing = useSoundStore((s) => s.setVoicing);
  const setBassMode = useSoundStore((s) => s.setBassMode);
  const setDrumPattern = useSoundStore((s) => s.setDrumPattern);

  return (
    <div className={styles.panel}>
      <div className={styles.label}>Sound Settings</div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>Voicing</div>
        <div className={styles.options}>
          {VOICING_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              className={`${styles.optionBtn} ${voicing === opt.value ? styles.active : ''}`}
              onClick={() => setVoicing(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>Bass</div>
        <div className={styles.options}>
          {BASS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              className={`${styles.optionBtn} ${bassMode === opt.value ? styles.active : ''}`}
              onClick={() => setBassMode(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>Drums</div>
        <div className={styles.options}>
          {DRUM_PATTERNS.map((p) => (
            <button
              key={p.name}
              className={`${styles.optionBtn} ${drumPattern === p.name ? styles.active : ''}`}
              onClick={() => setDrumPattern(p.name)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
