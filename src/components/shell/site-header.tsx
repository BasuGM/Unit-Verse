"use client";

import { Search, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wordmark } from "@/components/wordmark";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/cn";
import { MobileNav } from "./mobile-nav";
import { navItems } from "./nav";
import { useSearchPalette } from "./search-context";
import { ThemeMenu } from "./theme-menu";

export function SiteHeader() {
  const pathname = usePathname();
  const { setOpen } = useSearchPalette();

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg">
      <div className="mx-auto flex h-13 w-full max-w-page items-center gap-3 px-4 md:px-6 lg:px-8">
        <Wordmark />
        <nav className="ml-3 hidden items-center gap-1 md:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-7 items-center rounded-sm px-2.5 text-[13px] font-medium transition-colors duration-150",
                  active ? "bg-surface-2 text-text-primary" : "text-text-tertiary hover:text-text-secondary",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="hidden h-8 items-center gap-2 rounded-sm border border-border bg-surface-1 px-2.5 text-[13px] text-text-tertiary transition-colors duration-150 hover:border-border-strong hover:text-text-secondary lg:inline-flex lg:w-56"
          >
            <Search className="size-3.5" strokeWidth={1.75} />
            <span className="flex-1 text-left">Search units</span>
            <Kbd>⌘K</Kbd>
          </button>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Search" onClick={() => setOpen(true)}>
            <Search className="size-4" strokeWidth={1.75} />
          </Button>
          <ThemeMenu />
          <Link
            href="/settings"
            aria-label="Settings"
            className="hidden size-7 items-center justify-center rounded-sm text-text-secondary transition-colors duration-150 hover:bg-surface-2 hover:text-text-primary md:inline-flex"
          >
            <Settings className="size-4" strokeWidth={1.75} />
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
