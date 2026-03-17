import { useParams, useNavigate, Link } from 'react-router-dom';
import { LESSONS } from '@/constants/lessons';
import { useLessonStore } from '@/store/useLessonStore';
import { useProgressionStore } from '@/store/useProgressionStore';
import { usePlaybackStore } from '@/store/usePlaybackStore';
import { useSoundStore } from '@/store/useSoundStore';
import { InteractiveExample } from './InteractiveExample';
import type { LessonPreset } from '@/constants/lessons';
import styles from './LessonView.module.css';

export function LessonView() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const lesson = LESSONS.find((l) => l.id === lessonId);
  const completeLesson = useLessonStore((s) => s.completeLesson);
  const progress = useLessonStore((s) => s.progress);

  if (!lesson) {
    return (
      <div className={styles.notFound}>
        Lesson not found. <Link to="/lessons">Back to lessons</Link>
      </div>
    );
  }

  const isCompleted = progress[lesson.id]?.completed ?? false;

  const handleTryIt = (preset: LessonPreset) => {
    const progStore = useProgressionStore.getState();
    const playbackStore = usePlaybackStore.getState();
    const soundStore = useSoundStore.getState();

    progStore.setBarCount(preset.chords.length);
    preset.chords.forEach((chord, i) => {
      progStore.setChord(i, chord);
    });

    playbackStore.setBpm(preset.bpm);
    soundStore.setVoicing(preset.voicing);
    soundStore.setBassMode(preset.bassMode);
    soundStore.setDrumPattern(preset.drumPattern);

    navigate('/');
  };

  const handleComplete = () => {
    completeLesson(lesson.id);
  };

  const prevLesson = lesson.number > 1 ? LESSONS[lesson.number - 2] : undefined;
  const nextLesson = lesson.number < LESSONS.length ? LESSONS[lesson.number] : undefined;

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <Link to="/lessons" className={styles.backLink}>
          ← All Lessons
        </Link>

        <div className={styles.lessonNumber}>Lesson {lesson.number}</div>
        <h1 className={styles.title}>{lesson.title}</h1>
        <p className={styles.subtitle}>{lesson.subtitle}</p>

        <div className={styles.steps}>
          {lesson.steps.map((step, i) => (
            <div key={i}>
              {step.type === 'text' && (
                <p className={styles.textStep}>{step.content}</p>
              )}
              {step.type === 'example' && step.example && (
                <InteractiveExample example={step.example} />
              )}
              {step.type === 'tryit' && step.preset && (
                <button
                  className={styles.tryitBtn}
                  onClick={() => handleTryIt(step.preset!)}
                >
                  → {step.tryitLabel ?? 'Try it yourself'}
                </button>
              )}
            </div>
          ))}
        </div>

        {!isCompleted && (
          <button className={styles.completeBtn} onClick={handleComplete}>
            Mark as complete
          </button>
        )}

        <div className={styles.navFooter}>
          {prevLesson && (
            <Link to={`/lessons/${prevLesson.id}`} className={styles.navPrev}>
              ← {prevLesson.title}
            </Link>
          )}
          {nextLesson && (
            <Link to={`/lessons/${nextLesson.id}`} className={styles.navNext}>
              {nextLesson.title} →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
