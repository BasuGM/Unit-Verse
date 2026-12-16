"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Field } from "@/components/ui/field";
import { categories, catalogCounts, getCategory } from "@/lib/units";
import { FILTERS, GROUPS } from "@/lib/units/groups";
import type { TagId } from "@/lib/units/types";
import { hitHref, searchCatalog } from "@/lib/search";
import { cn } from "@/lib/cn";
import { useLibrary } from "@/stores/library";
import { CategoryCard } from "./category-card";

export function Directory() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | TagId>("all");
  const counts = catalogCounts();
  const favorites = useLibrary((state) => state.favorites);
  const recents = useLibrary((state) => state.recents);
  const searching = query.trim().length > 0;
  const result = useMemo(() => searchCatalog(query, 24), [query]);

  const visible = categories.filter((category) => filter === "all" || category.tags.includes(filter));
  const pinned = favorites.map((id) => getCategory(id)).filter((category) => category !== undefined);
  const recent = recents.map((id) => getCategory(id)).filter((category) => category !== undefined);

  return (
    <div className="py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-page-title text-text-primary">All measurements</h1>
          <p className="mt-2 max-w-xl text-body text-text-secondary">
            Choose a category to edit any of its units. Every equivalent value updates together.
          </p>
        </div>
        <p className="font-mono text-[12px] tracking-normal text-text-tertiary">
          {counts.categories} categories · {counts.units} units
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="sr-only" htmlFor="directory-search">Search categories and units</label>
        <Field
          id="directory-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search categories, units, symbols"
          className="sm:max-w-sm"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
        />
        <div className="no-scrollbar flex gap-1 overflow-x-auto">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={cn(
                "h-7 shrink-0 rounded-sm px-2.5 text-[13px] font-medium transition-colors duration-150",
                filter === item.id
                  ? "bg-surface-tertiary text-text-primary"
                  : "text-text-tertiary hover:text-text-secondary",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {searching ? (
        <section className="mt-8">
          <h2 className="text-[13px] font-medium text-text-tertiary">Results</h2>
          {result.disambiguate ? (
            <p className="mt-2 text-[13px] text-text-secondary">Several units share this symbol. Pick the one you mean.</p>
          ) : null}
          {result.hits.length === 0 ? (
            <p className="mt-4 text-[14px] text-text-secondary">No measurements match.</p>
          ) : (
            <ul className="mt-3 divide-y divide-border overflow-hidden rounded-md border border-border bg-surface-1">
              {result.hits.map((hit) => (
                <li key={hit.key}>
                  <Link href={hitHref(hit)} className="flex h-11 items-center justify-between gap-3 px-3 hover:bg-surface-2">
                    <span className="truncate text-[14px] font-medium text-text-primary">{hit.title}</span>
                    <span className="shrink-0 truncate font-mono text-[12px] tracking-normal text-text-tertiary">
                      {hit.value ? `${hit.value} · ` : ""}{hit.subtitle}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : (
        <>
          {pinned.length > 0 ? (
            <section className="mt-8">
              <h2 className="text-[13px] font-medium text-text-tertiary">Pinned</h2>
              <div className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(min(100%,228px),1fr))] gap-3">
                {pinned.map((category) => <CategoryCard key={category.id} category={category} />)}
              </div>
            </section>
          ) : null}
          {recent.length > 0 ? (
            <section className="mt-8">
              <h2 className="text-[13px] font-medium text-text-tertiary">Recent</h2>
              <div className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(min(100%,228px),1fr))] gap-3">
                {recent.map((category) => <CategoryCard key={category.id} category={category} />)}
              </div>
            </section>
          ) : null}
          {GROUPS.map((group) => {
            const items = visible.filter((category) => category.group === group.id);
            if (items.length === 0) return null;
            return (
              <section key={group.id} className="mt-8">
                <h2 className="text-[13px] font-medium text-text-tertiary">
                  {group.label}
                  <span className="ml-2 font-mono text-[12px] font-normal tracking-normal">{items.length}</span>
                </h2>
                <div className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(min(100%,228px),1fr))] gap-3">
                  {items.map((category) => <CategoryCard key={category.id} category={category} />)}
                </div>
              </section>
            );
          })}
        </>
      )}
    </div>
  );
}
