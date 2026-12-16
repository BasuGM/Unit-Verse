"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const SearchContext = createContext<{ open: boolean; setOpen: (open: boolean) => void } | null>(null);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return <SearchContext.Provider value={{ open, setOpen }}>{children}</SearchContext.Provider>;
}

export function useSearchPalette() {
  const value = useContext(SearchContext);
  if (!value) throw new Error("Search palette is unavailable");
  return value;
}
