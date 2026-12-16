"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { z } from "zod";
import { getCategory } from "@/lib/units";
import { LIBRARY_STORAGE_KEY } from "./keys";

const librarySchema = z.object({
  favorites: z.array(z.string()).max(40),
  recents: z.array(z.string()).max(8),
});

type Library = {
  favorites: string[];
  recents: string[];
  toggleFavorite: (id: string) => void;
  touch: (id: string) => void;
};

function known(ids: string[], limit: number): string[] {
  return ids.filter((id) => getCategory(id)).slice(0, limit);
}

export const useLibrary = create<Library>()(
  persist(
    (set) => ({
      favorites: [],
      recents: [],
      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((item) => item !== id)
            : [...state.favorites, id],
        })),
      touch: (id) =>
        set((state) => ({
          recents: [id, ...state.recents.filter((item) => item !== id)].slice(0, 6),
        })),
    }),
    {
      name: LIBRARY_STORAGE_KEY,
      skipHydration: true,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ favorites: state.favorites, recents: state.recents }),
      merge: (persisted, current) => {
        const parsed = librarySchema.safeParse(persisted);
        if (!parsed.success) return current;
        return {
          ...current,
          favorites: known(parsed.data.favorites, 40),
          recents: known(parsed.data.recents, 6),
        };
      },
    },
  ),
);
