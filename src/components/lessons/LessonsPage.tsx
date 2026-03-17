import { Link } from 'react-router-dom';
import { LESSONS } from '@/constants/lessons';
import { useLessonStore } from '@/store/useLessonStore';
import { LessonCard } from './LessonCard';
import styles from './LessonsPage.module.css';

export function LessonsPage() {
  const progress = useLessonStore((s) => s.progress);

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.hero}>
          <h1 className={styles.title}>Learn by Doing</h1>
          <p className={styles.subtitle}>
            7 lessons. No flashcards. You'll play chords from step one
            and absorb theory through your ears, not your eyes.
          </p>
        </div>
        <div className={styles.grid}>
          {LESSONS.map((lesson) => (
            <Link
              key={lesson.id}
              to={`/lessons/${lesson.id}`}
              className={styles.cardLink}
            >
              <LessonCard
                lesson={lesson}
                completed={progress[lesson.id]?.completed ?? false}
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
