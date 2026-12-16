"use client";

import { ArrowUpRight, Star } from "lucide-react";
import Link from "next/link";
import { CategoryIcon } from "@/components/category-icon";
import { categorySymbols } from "@/lib/units";
import type { Category } from "@/lib/units/types";
import { cn } from "@/lib/cn";
import { useLibrary } from "@/stores/library";

export function CategoryCard({ category, compact = false }: { category: Category; compact?: boolean }) {
  const favorites = useLibrary((state) => state.favorites);
  const toggle = useLibrary((state) => state.toggleFavorite);
  const active = favorites.includes(category.id);

  return (
    <article className="group relative rounded-md border border-border bg-surface-1 transition-[background-color,border-color] duration-150 hover:border-border-strong hover:bg-surface-2">
      <Link
        href={`/convert/${category.id}/`}
        className={cn("flex flex-col gap-2 rounded-md p-4", compact && "gap-1.5 p-3")}
      >
        <span className="flex items-center gap-2.5 pr-6">
          <span className="grid size-7 shrink-0 place-items-center rounded-sm border border-border bg-bg text-text-secondary">
            <CategoryIcon icon={category.icon} />
          </span>
          <span className="truncate text-[15px] leading-5 font-medium tracking-[-0.011em] text-text-primary">
            {category.name}
          </span>
        </span>
        <span className="flex items-center justify-between gap-3 pl-9">
          <span className="truncate font-mono text-[12px] leading-[1.4] tracking-normal text-text-tertiary">
            {categorySymbols(category)}
          </span>
          <ArrowUpRight className="size-3.5 shrink-0 text-text-quaternary transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-text-tertiary" strokeWidth={1.75} />
        </span>
      </Link>
      <button
        type="button"
        aria-pressed={active}
        aria-label={active ? `Unpin ${category.name}` : `Pin ${category.name}`}
        onClick={() => toggle(category.id)}
        className={cn(
          "absolute top-2.5 right-2.5 inline-flex size-7 items-center justify-center rounded-sm text-text-tertiary transition-opacity duration-150 hover:text-text-primary focus-visible:opacity-100",
          active ? "text-text-primary opacity-100" : "opacity-100 sm:opacity-0 sm:group-hover:opacity-100",
        )}
      >
        <Star className="size-3.5" strokeWidth={1.75} fill={active ? "currentColor" : "none"} />
      </button>
    </article>
  );
}
