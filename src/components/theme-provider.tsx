"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { DEFAULT_THEME, THEME_STORAGE_KEY } from "@/lib/theme";

const themeEvent = "unitverse-theme";

type ThemeContextValue = {
  theme: string | undefined;
  setTheme: (theme: string) => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: undefined,
  setTheme: () => {},
});

function readTheme(): string {
  return localStorage.getItem(THEME_STORAGE_KEY) || DEFAULT_THEME;
}

function subscribe(onStoreChange: () => void) {
  const onChange = () => onStoreChange();
  window.addEventListener("storage", onChange);
  window.addEventListener(themeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(themeEvent, onChange);
  };
}

function resolvedTheme(theme: string): "light" | "dark" {
  if (theme === "system") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return theme === "light" ? "light" : "dark";
}

function applyTheme(theme: string) {
  const value = resolvedTheme(theme);
  document.documentElement.setAttribute("data-theme", value);
  document.documentElement.style.colorScheme = value;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => undefined);

  useEffect(() => {
    if (!theme) return;
    applyTheme(theme);
    if (theme !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => applyTheme("system");
    media.addEventListener("change", onScheme);
    return () => media.removeEventListener("change", onScheme);
  }, [theme]);

  const setTheme = useCallback((next: string) => {
    localStorage.setItem(THEME_STORAGE_KEY, next);
    const style = document.createElement("style");
    style.appendChild(document.createTextNode("*,*::before,*::after{transition:none!important}"));
    document.head.appendChild(style);
    applyTheme(next);
    window.getComputedStyle(document.body);
    window.dispatchEvent(new Event(themeEvent));
    requestAnimationFrame(() => style.remove());
  }, []);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
