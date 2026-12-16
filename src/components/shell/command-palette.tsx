"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { hitHref, searchCatalog, type SearchHit } from "@/lib/search";
import { useSearchPalette } from "./search-context";

export function CommandPalette() {
  const { open, setOpen } = useSearchPalette();
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay" />
        <Dialog.Content className="fixed inset-x-4 top-[12vh] z-50 mx-auto max-w-lg overflow-hidden rounded-lg border border-border-strong bg-surface-1 shadow-dialog outline-none">
          <Dialog.Title className="sr-only">Search measurements</Dialog.Title>
          {open ? <PaletteSearch onNavigate={() => setOpen(false)} /> : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function PaletteSearch({ onNavigate }: { onNavigate: () => void }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const result = searchCatalog(query, 12);

  function go(hit: SearchHit) {
    onNavigate();
    router.push(hitHref(hit));
  }

  return (
          <Command shouldFilter={false} label="Search measurements">
            <Command.Input
              value={query}
              onValueChange={setQuery}
              placeholder="Search categories, units, symbols"
              className="h-12 w-full border-b border-border bg-transparent px-4 text-[15px] text-text-primary outline-none placeholder:text-text-quaternary"
            />
            <Command.List className="max-h-80 overflow-y-auto p-1.5">
              <Command.Empty className="px-3 py-6 text-center text-[13px] text-text-tertiary">
                No measurements match.
              </Command.Empty>
              {result.disambiguate ? (
                <p className="px-2.5 py-1.5 text-[12px] text-text-tertiary">Several units share this symbol.</p>
              ) : null}
              {result.hits.map((hit) => (
                <Command.Item
                  key={hit.key}
                  value={hit.key}
                  onSelect={() => go(hit)}
                  className="flex h-9 cursor-pointer items-center justify-between gap-3 rounded-xs px-2.5 text-[13px] text-text-secondary outline-none data-[selected=true]:bg-surface-2 data-[selected=true]:text-text-primary"
                >
                  <span className="truncate font-medium text-text-primary">{hit.title}</span>
                  <span className="shrink-0 truncate font-mono text-[12px] text-text-tertiary">
                    {hit.value ? `${hit.value} · ` : ""}{hit.subtitle}
                  </span>
                </Command.Item>
              ))}
            </Command.List>
          </Command>
  );
}
