"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { z } from "zod";
import type { FormatPrefs } from "@/lib/conversion/format";
import { PREFERENCES_STORAGE_KEY } from "./keys";

export const preferencesSchema = z.object({
  mode: z.enum(["significant", "decimal"]),
  digits: z.number().int().min(0).max(15),
  notation: z.enum(["auto", "standard", "scientific"]),
  grouping: z.enum(["intl", "indian", "none"]),
  trimZeros: z.boolean(),
  systemOrder: z.enum(["common", "metric-first", "imperial-first"]),
  sidebarOpen: z.boolean(),
});

export type Preferences = z.infer<typeof preferencesSchema>;

export const defaultPreferences: Preferences = {
  mode: "significant",
  digits: 10,
  notation: "auto",
  grouping: "intl",
  trimZeros: true,
  systemOrder: "common",
  sidebarOpen: true,
};

type Store = Preferences & {
  patch: (partial: Partial<Preferences>) => void;
  reset: () => void;
};

export const usePreferences = create<Store>()(
  persist(
    (set) => ({
      ...defaultPreferences,
      patch: (partial) => set(partial),
      reset: () => set(defaultPreferences),
    }),
    {
      name: PREFERENCES_STORAGE_KEY,
      skipHydration: true,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        mode: state.mode,
        digits: state.digits,
        notation: state.notation,
        grouping: state.grouping,
        trimZeros: state.trimZeros,
        systemOrder: state.systemOrder,
        sidebarOpen: state.sidebarOpen,
      }),
      merge: (persisted, current) => {
        const parsed = preferencesSchema.safeParse(persisted);
        return parsed.success ? { ...current, ...parsed.data } : current;
      },
    },
  ),
);

export function formatPrefs(prefs: Preferences): FormatPrefs {
  return {
    mode: prefs.mode,
    digits: prefs.digits,
    notation: prefs.notation,
    grouping: prefs.grouping,
    trimZeros: prefs.trimZeros,
  };
}
