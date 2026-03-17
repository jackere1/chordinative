import { Routes, Route } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { PracticePage } from '@/components/practice/PracticePage';
import { LessonsPage } from '@/components/lessons/LessonsPage';
import { LessonView } from '@/components/lessons/LessonView';
import { useAudioEngine } from '@/hooks/useAudioEngine';

export default function App() {
  useAudioEngine();

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<PracticePage />} />
        <Route path="/lessons" element={<LessonsPage />} />
        <Route path="/lessons/:lessonId" element={<LessonView />} />
      </Routes>
    </>
  );
}
