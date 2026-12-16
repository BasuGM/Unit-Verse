"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_THEME, THEME_STORAGE_KEY } from "@/lib/theme";

type ThemeContextValue = {
  theme: string | undefined;
  setTheme: (theme: string) => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: undefined,
  setTheme: () => {},
});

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
  const [theme, setThemeState] = useState<string | undefined>(undefined);

  useEffect(() => {
    const read = () => localStorage.getItem(THEME_STORAGE_KEY) || DEFAULT_THEME;
    setThemeState(read());

    const onStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      const next = event.newValue || DEFAULT_THEME;
      setThemeState(next);
      applyTheme(next);
    };
    const onScheme = () => {
      if ((localStorage.getItem(THEME_STORAGE_KEY) || DEFAULT_THEME) === "system") applyTheme("system");
    };
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    window.addEventListener("storage", onStorage);
    media.addEventListener("change", onScheme);
    return () => {
      window.removeEventListener("storage", onStorage);
      media.removeEventListener("change", onScheme);
    };
  }, []);

  const setTheme = useCallback((next: string) => {
    setThemeState(next);
    localStorage.setItem(THEME_STORAGE_KEY, next);
    const style = document.createElement("style");
    style.appendChild(document.createTextNode("*,*::before,*::after{transition:none!important}"));
    document.head.appendChild(style);
    applyTheme(next);
    window.getComputedStyle(document.body);
    requestAnimationFrame(() => style.remove());
  }, []);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
