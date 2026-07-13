import { create } from 'zustand';
import type { Favorite } from '@shared/types';

interface FavoritesState {
  favorites: Favorite[];
  setFavorites: (f: Favorite[]) => void;
  addFavorite: (f: Favorite) => void;
  removeFavorite: (id: string) => void;
  updateFavorite: (id: string, updates: Partial<Favorite>) => void;
}

export const useFavoritesStore = create<FavoritesState>((set) => ({
  favorites: [],
  setFavorites: (favorites) => set({ favorites }),
  addFavorite: (f) => set((s) => ({ favorites: [...s.favorites, f] })),
  removeFavorite: (id) => set((s) => ({ favorites: s.favorites.filter(f => f.id !== id) })),
  updateFavorite: (id, updates) => set((s) => ({
    favorites: s.favorites.map(f => f.id === id ? { ...f, ...updates } : f),
  })),
}));
