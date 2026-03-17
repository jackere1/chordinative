import type { Lesson } from '@/constants/lessons';
import styles from './LessonCard.module.css';

interface LessonCardProps {
  lesson: Lesson;
  completed: boolean;
}

export function LessonCard({ lesson, completed }: LessonCardProps) {
  return (
    <div className={`${styles.card} ${completed ? styles.completed : ''}`}>
      <div className={styles.number}>{lesson.number}</div>
      <div className={styles.content}>
        <div className={styles.title}>{lesson.title}</div>
        <div className={styles.subtitle}>{lesson.subtitle}</div>
        <div className={styles.description}>{lesson.description}</div>
      </div>
      {completed && <div className={styles.check}>Done</div>}
    </div>
  );
}
