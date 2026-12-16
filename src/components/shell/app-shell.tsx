"use client";

import * as Tooltip from "@radix-ui/react-tooltip";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { hydrateStores } from "@/stores/hydrate";
import { CommandPalette } from "./command-palette";
import { SearchProvider } from "./search-context";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function AppShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    void hydrateStores();
  }, []);

  return (
    <Tooltip.Provider delayDuration={400}>
      <SearchProvider>
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <CommandPalette />
      </SearchProvider>
    </Tooltip.Provider>
  );
}
