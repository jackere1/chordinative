import type { ChordSlot } from '@/types/progression';

const STORAGE_KEY = 'chordinative_progression';

export function saveProgression(bars: ChordSlot[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bars));
  } catch {
    // localStorage might be full or unavailable
  }
}

export function loadProgression(): ChordSlot[] | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    return JSON.parse(data) as ChordSlot[];
  } catch {
    return null;
  }
}
