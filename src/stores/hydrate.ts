"use client";

import { useLibrary } from "./library";
import { usePreferences } from "./preferences";

let hydration: Promise<void> | null = null;

export function hydrateStores(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  hydration ??= Promise.all([
    usePreferences.persist.rehydrate(),
    useLibrary.persist.rehydrate(),
  ]).then(() => undefined);
  return hydration;
}
