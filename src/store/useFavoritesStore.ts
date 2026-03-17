import { create } from 'zustand';
import type { ChordSlot } from '@/types/progression';
import type { VoicingMode, BassMode, DrumPatternName, ToneName } from '@/types/playback';

export interface Favorite {
  id: string;
  name: string;
  bars: ChordSlot[];
  bpm: number;
  voicing: VoicingMode;
  bassMode: BassMode;
  drumPattern: DrumPatternName;
  tone: ToneName;
  createdAt: number;
}

interface FavoritesState {
  favorites: Favorite[];
  saveFavorite: (fav: Omit<Favorite, 'id' | 'createdAt'>) => void;
  removeFavorite: (id: string) => void;
  renameFavorite: (id: string, name: string) => void;
}

const STORAGE_KEY = 'chordinative_favorites';

function loadFavorites(): Favorite[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data) as Favorite[];
  } catch {
    return [];
  }
}

function persist(favorites: Favorite[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    // storage full or unavailable
  }
}

export const useFavoritesStore = create<FavoritesState>((set) => ({
  favorites: loadFavorites(),

  saveFavorite: (fav) =>
    set((state) => {
      const newFav: Favorite = {
        ...fav,
        id: crypto.randomUUID(),
        createdAt: Date.now(),
      };
      const updated = [newFav, ...state.favorites];
      persist(updated);
      return { favorites: updated };
    }),

  removeFavorite: (id) =>
    set((state) => {
      const updated = state.favorites.filter((f) => f.id !== id);
      persist(updated);
      return { favorites: updated };
    }),

  renameFavorite: (id, name) =>
    set((state) => {
      const updated = state.favorites.map((f) =>
        f.id === id ? { ...f, name } : f,
      );
      persist(updated);
      return { favorites: updated };
    }),
}));
