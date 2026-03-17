import { useState, useCallback, useRef } from 'react';
import { AudioEngine } from '@/audio/AudioEngine';
import { playChord } from '@/audio/synth/ChordSynth';
import { buildChord } from '@/engine/chordBuilder';
import type { LessonChordExample } from '@/constants/lessons';
import styles from './InteractiveExample.module.css';

export function InteractiveExample({ example }: { example: LessonChordExample }) {
  const [playing, setPlaying] = useState(false);
  const timeoutsRef = useRef<number[]>([]);

  const handlePlay = useCallback(() => {
    if (playing) {
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
      setPlaying(false);
      return;
    }

    setPlaying(true);
    const engine = AudioEngine.getInstance();
    engine.resume();

    const beatDuration = 60 / example.bpm;
    const barDuration = beatDuration * 4;

    example.chords.forEach((chord, i) => {
      const notes = buildChord(chord.root, chord.type);
      const startTime = engine.currentTime + i * barDuration + 0.01;
      playChord(engine.ctx, engine.chordGain, notes, example.voicing, startTime, barDuration * 0.9);
    });

    const totalDuration = example.chords.length * barDuration * 1000;
    const tid = window.setTimeout(() => {
      setPlaying(false);
    }, totalDuration);
    timeoutsRef.current.push(tid);
  }, [example, playing]);

  return (
    <div className={styles.example}>
      <div className={styles.label}>{example.label}</div>
      <button
        className={`${styles.playBtn} ${playing ? styles.playing : ''}`}
        onClick={handlePlay}
      >
        {playing ? '■ Stop' : '▶ Hear it'}
      </button>
    </div>
  );
}
