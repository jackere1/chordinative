import { GENRE_PRESETS, SONG_PRESETS } from '@/constants/genres';
import { useProgressionStore } from '@/store/useProgressionStore';
import { usePlaybackStore } from '@/store/usePlaybackStore';
import { useSoundStore } from '@/store/useSoundStore';
import type { GenrePreset } from '@/types/genre';
import styles from './GenrePanel.module.css';

export function GenrePanel() {
  const loadPreset = useProgressionStore((s) => s.loadPreset);
  const setBpm = usePlaybackStore((s) => s.setBpm);
  const setVoicing = useSoundStore((s) => s.setVoicing);
  const setBassMode = useSoundStore((s) => s.setBassMode);
  const setDrumPattern = useSoundStore((s) => s.setDrumPattern);

  const setTone = useSoundStore((s) => s.setTone);

  const handleSelect = (preset: GenrePreset) => {
    loadPreset(preset);
    setBpm(preset.bpm);
    setVoicing(preset.voicing);
    setBassMode(preset.bassMode);
    setDrumPattern(preset.drumPattern);
    if (preset.tone) setTone(preset.tone);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.sectionLabel}>Genres</div>
      <div className={styles.container}>
        <div className={styles.strip}>
          {GENRE_PRESETS.map((preset) => (
            <button
              key={preset.name}
              className={styles.card}
              onClick={() => handleSelect(preset)}
              title={preset.description}
            >
              <span className={styles.icon}>{preset.icon}</span>
              <span className={styles.name}>{preset.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.sectionLabel}>Famous Songs</div>
      <div className={styles.container}>
        <div className={styles.strip}>
          {SONG_PRESETS.map((preset) => (
            <button
              key={preset.name}
              className={styles.card}
              onClick={() => handleSelect(preset)}
              title={preset.description}
            >
              <span className={styles.icon}>{preset.icon}</span>
              <span className={styles.name}>{preset.name}</span>
              {preset.artist && <span className={styles.artist}>{preset.artist}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
