import { useSoundStore } from '@/store/useSoundStore';
import type { VoicingMode, BassMode, ToneName } from '@/types/playback';
import { DRUM_PATTERNS } from '@/constants/drums';
import { TONE_PRESETS } from '@/constants/tones';
import { Slider } from '@/components/shared/Slider';
import styles from './SoundPanel.module.css';

const VOICING_OPTIONS: { value: VoicingMode; label: string }[] = [
  { value: 'block', label: 'Block' },
  { value: 'strum', label: 'Strum' },
  { value: 'spread', label: 'Spread' },
  { value: 'arp-up', label: 'Arp Up' },
  { value: 'arp-down', label: 'Arp Down' },
  { value: 'arp-wave', label: 'Arp Wave' },
];

const BASS_OPTIONS: { value: BassMode; label: string }[] = [
  { value: 'root', label: 'Root' },
  { value: 'pulse', label: 'Pulse' },
  { value: 'walking', label: 'Walking' },
  { value: 'octave', label: 'Octave' },
  { value: 'arpeggio', label: 'Arpeggio' },
  { value: 'syncopated', label: 'Synco' },
  { value: 'off', label: 'Off' },
];

export function SoundPanel() {
  const voicing = useSoundStore((s) => s.voicing);
  const bassMode = useSoundStore((s) => s.bassMode);
  const drumPattern = useSoundStore((s) => s.drumPattern);
  const tone = useSoundStore((s) => s.tone);
  const swing = useSoundStore((s) => s.swing);
  const volumes = useSoundStore((s) => s.volumes);
  const setVoicing = useSoundStore((s) => s.setVoicing);
  const setBassMode = useSoundStore((s) => s.setBassMode);
  const setDrumPattern = useSoundStore((s) => s.setDrumPattern);
  const setTone = useSoundStore((s) => s.setTone);
  const setSwing = useSoundStore((s) => s.setSwing);
  const setVolume = useSoundStore((s) => s.setVolume);

  return (
    <div className={styles.panel}>
      <div className={styles.label}>Sound Settings</div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>Tone</div>
        <div className={styles.options}>
          {TONE_PRESETS.map((t) => (
            <button
              key={t.name}
              className={`${styles.optionBtn} ${tone === t.name ? styles.active : ''}`}
              onClick={() => setTone(t.name as ToneName)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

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

      <div className={styles.section}>
        <div className={styles.sectionTitle}>Swing</div>
        <Slider value={swing} min={0} max={100} step={5} onChange={setSwing} />
      </div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>Mix</div>
        <div className={styles.sliders}>
          <Slider label="Master" value={Math.round(volumes.master * 100)} min={0} max={100} onChange={(v) => setVolume('master', v / 100)} />
          <Slider label="Chords" value={Math.round(volumes.chord * 100)} min={0} max={100} onChange={(v) => setVolume('chord', v / 100)} />
          <Slider label="Bass" value={Math.round(volumes.bass * 100)} min={0} max={100} onChange={(v) => setVolume('bass', v / 100)} />
          <Slider label="Drums" value={Math.round(volumes.drums * 100)} min={0} max={100} onChange={(v) => setVolume('drums', v / 100)} />
        </div>
      </div>
    </div>
  );
}
