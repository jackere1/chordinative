import { create } from 'zustand';

interface LessonProgress {
  completedSteps: number[];
  completed: boolean;
  lastVisited: number;
}

interface LessonState {
  progress: Record<string, LessonProgress>;
  completeStep: (lessonId: string, stepIndex: number) => void;
  completeLesson: (lessonId: string) => void;
}

const STORAGE_KEY = 'chordinative_lessons';

function loadProgress(): Record<string, LessonProgress> {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return {};
    return JSON.parse(data) as Record<string, LessonProgress>;
  } catch {
    return {};
  }
}

function saveProgress(progress: Record<string, LessonProgress>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // localStorage unavailable
  }
}

export const useLessonStore = create<LessonState>((set) => ({
  progress: loadProgress(),

  completeStep: (lessonId, stepIndex) =>
    set((state) => {
      const existing = state.progress[lessonId] ?? {
        completedSteps: [],
        completed: false,
        lastVisited: Date.now(),
      };
      const steps = existing.completedSteps.includes(stepIndex)
        ? existing.completedSteps
        : [...existing.completedSteps, stepIndex];
      const updated = {
        ...state.progress,
        [lessonId]: { ...existing, completedSteps: steps, lastVisited: Date.now() },
      };
      saveProgress(updated);
      return { progress: updated };
    }),

  completeLesson: (lessonId) =>
    set((state) => {
      const existing = state.progress[lessonId] ?? {
        completedSteps: [],
        completed: false,
        lastVisited: Date.now(),
      };
      const updated = {
        ...state.progress,
        [lessonId]: { ...existing, completed: true, lastVisited: Date.now() },
      };
      saveProgress(updated);
      return { progress: updated };
    }),
}));
