import { useCallback } from 'react';
import { useFavoritesStore, type Favorite } from '@/store/useFavoritesStore';
import { useProgressionStore } from '@/store/useProgressionStore';
import { usePlaybackStore } from '@/store/usePlaybackStore';
import { useSoundStore } from '@/store/useSoundStore';
import { useUIStore } from '@/store/useUIStore';
import { AudioEngine } from '@/audio/AudioEngine';
import { playChord } from '@/audio/synth/ChordSynth';
import { buildChord } from '@/engine/chordBuilder';
import { TONE_PRESETS } from '@/constants/tones';
import { formatChordName } from '@/utils/notation';
import styles from './FavoritesPanel.module.css';

export function FavoritesPanel() {
  const favorites = useFavoritesStore((s) => s.favorites);
  const saveFavorite = useFavoritesStore((s) => s.saveFavorite);
  const removeFavorite = useFavoritesStore((s) => s.removeFavorite);
  const notation = useUIStore((s) => s.notation);

  const handleSave = useCallback(() => {
    const { bars } = useProgressionStore.getState();
    const { bpm } = usePlaybackStore.getState();
    const { voicing, bassMode, drumPattern, tone } = useSoundStore.getState();

    const hasChords = bars.some((b) => b.chord !== null);
    if (!hasChords) return;

    const chordNames = bars
      .filter((b) => b.chord)
      .map((b) => formatChordName(b.chord!.root, b.chord!.type, 'latin'))
      .join(' – ');

    saveFavorite({
      name: chordNames,
      bars,
      bpm,
      voicing,
      bassMode,
      drumPattern,
      tone,
    });
  }, [saveFavorite]);

  const handleLoad = useCallback((fav: Favorite) => {
    const progStore = useProgressionStore.getState();
    const playbackStore = usePlaybackStore.getState();
    const soundStore = useSoundStore.getState();

    progStore.setBarCount(fav.bars.length);
    fav.bars.forEach((slot, i) => {
      progStore.setChord(i, slot.chord);
    });
    playbackStore.setBpm(fav.bpm);
    soundStore.setVoicing(fav.voicing);
    soundStore.setBassMode(fav.bassMode);
    soundStore.setDrumPattern(fav.drumPattern);
    if (fav.tone) soundStore.setTone(fav.tone);
  }, []);

  const handlePlay = useCallback((fav: Favorite) => {
    const engine = AudioEngine.getInstance();
    engine.resume();

    const beatDuration = 60 / fav.bpm;
    const barDuration = beatDuration * 4;
    const tonePreset = TONE_PRESETS.find(t => t.name === fav.tone) ?? TONE_PRESETS[0]!;

    fav.bars.forEach((slot, i) => {
      if (!slot.chord) return;
      const notes = buildChord(slot.chord.root, slot.chord.type);
      const startTime = engine.currentTime + i * barDuration + 0.01;
      playChord(engine.ctx, engine.chordGain, notes, fav.voicing, startTime, barDuration * 0.9, tonePreset);
    });
  }, []);

  const chordSummary = (fav: Favorite) => {
    return fav.bars
      .filter((b) => b.chord)
      .map((b) => formatChordName(b.chord!.root, b.chord!.type, notation))
      .join(' – ');
  };

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.label}>Favorites</span>
        <button className={styles.saveBtn} onClick={handleSave}>
          + Save Current
        </button>
      </div>

      {favorites.length === 0 ? (
        <div className={styles.empty}>
          No favorites yet. Build a progression and save it.
        </div>
      ) : (
        <div className={styles.list}>
          {favorites.map((fav) => (
            <div key={fav.id} className={styles.card}>
              <div className={styles.cardInfo}>
                <div className={styles.cardName}>{chordSummary(fav)}</div>
                <div className={styles.cardMeta}>
                  {fav.bpm} BPM · {fav.voicing} · {fav.bassMode} bass · {fav.drumPattern}
                </div>
              </div>
              <div className={styles.cardActions}>
                <button
                  className={`${styles.actionBtn} ${styles.playBtn}`}
                  onClick={() => handlePlay(fav)}
                  title="Preview without loading"
                >
                  ▶
                </button>
                <button
                  className={`${styles.actionBtn} ${styles.loadBtn}`}
                  onClick={() => handleLoad(fav)}
                  title="Load into practice"
                >
                  Load
                </button>
                <button
                  className={`${styles.actionBtn} ${styles.deleteBtn}`}
                  onClick={() => removeFavorite(fav.id)}
                  title="Remove"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
