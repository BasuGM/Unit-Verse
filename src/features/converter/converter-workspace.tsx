"use client";

import * as Popover from "@radix-ui/react-popover";
import { ArrowLeft, PanelLeft, RotateCcw, Share, Star } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { CategoryIcon } from "@/components/category-icon";
import { CopyButton } from "@/components/copy-button";
import { Button } from "@/components/ui/button";
import { copyAll, copyLine, copyText } from "@/lib/conversion/copy";
import { formatDecimal, formatForCopy, formatForEdit } from "@/lib/conversion/format";
import { categories } from "@/lib/units";
import { orderSystems, orderUnits, SYSTEM_LABELS } from "@/lib/units/groups";
import type { Category, Unit } from "@/lib/units/types";
import { cn } from "@/lib/cn";
import type { ConverterState } from "@/lib/url";
import { formatPrefs, usePreferences } from "@/stores/preferences";
import { useLibrary } from "@/stores/library";
import { UnitRow } from "./unit-row";
import { useConverter } from "./use-converter";

export function ConverterWorkspace({
  category,
  initial,
  search = "",
}: {
  category: Category;
  initial: ConverterState;
  search?: string;
}) {
  const converter = useConverter(category, initial, search);
  const prefs = usePreferences();
  const formatting = formatPrefs(prefs);
  const favorite = useLibrary((state) => state.favorites.includes(category.id));
  const toggleFavorite = useLibrary((state) => state.toggleFavorite);
  const [focused, setFocused] = useState<string | null>(null);
  const [shareNote, setShareNote] = useState("");
  const canonical = category.units.find((unit) => unit.id === category.canonicalUnitId);
  const status = converter.radix ? converter.integers?.status : converter.decimal?.status;
  const message = converter.baseError || (converter.radix ? converter.integers?.message : converter.decimal?.message);
  const showError = status === "invalid" || status === "out-of-range" || status === "undefined" || Boolean(converter.baseError);
  const source = converter.state.source;
  const sourceUnit = source.kind === "unit"
    ? category.units.find((unit) => unit.id === source.unitId)
    : undefined;

  const systems = orderSystems(
    [...new Set(category.units.map((unit) => unit.system))],
    prefs.systemOrder,
  );

  function rowPresentation(unit: Unit) {
    const isSource = converter.state.source.kind === "unit" && converter.state.source.unitId === unit.id;
    const raw = isSource && converter.state.source.kind === "unit" ? converter.state.source.raw : "";
    if (converter.radix) {
      const shown = converter.integers?.texts[unit.id];
      const text = isSource ? raw : shown ?? "—";
      return {
        text: focused === unit.id && !isSource && shown ? shown.replace(/ /g, "") : text,
        approx: false,
        copyText: shown ? `${shown.replace(/ /g, "")} ${unit.symbol}` : "",
        readOnly: !isSource && !shown,
        invalid: isSource && (status === "invalid" || status === "out-of-range"),
      };
    }
    const value = converter.decimal?.units[unit.id];
    if (isSource) {
      return { text: raw, approx: false, copyText: value?.status === "ok" ? `${formatForCopy(value.value, formatting)} ${unit.symbol}` : "", readOnly: false, invalid: status === "invalid" || status === "out-of-range" || status === "undefined" };
    }
    if (!value || value.status !== "ok") {
      return { text: "—", approx: false, copyText: "", readOnly: true, invalid: false };
    }
    const display = formatDecimal(value.value, formatting);
    const edit = formatForEdit(value.value);
    return {
      text: focused === unit.id ? edit : display.text,
      approx: focused === unit.id ? false : display.rounded,
      copyText: `${formatForCopy(value.value, formatting)} ${unit.symbol}`,
      readOnly: false,
      invalid: false,
    };
  }

  const copyEverything = () => {
    const lines = category.units.flatMap((unit) => {
      const view = rowPresentation(unit);
      if (!view.copyText) return [];
      const value = view.copyText.replace(new RegExp(` ${escapeRegExp(unit.symbol)}$`), "");
      return [copyLine(unit.name, value, unit.symbol)];
    });
    return copyAll(category.name, lines);
  };

  return (
    <div className={cn("xl:grid xl:items-start xl:gap-8", prefs.sidebarOpen && "xl:grid-cols-[14rem_minmax(0,1fr)]")}>
      {prefs.sidebarOpen ? <CategorySidebar activeId={category.id} /> : null}
      <div className="min-w-0">
        <Link href="/" className="inline-flex items-center gap-1.5 text-[13px] text-text-tertiary hover:text-text-secondary">
          <ArrowLeft className="size-3.5" strokeWidth={1.75} />
          All measurements
        </Link>
        <div className="mt-3 flex items-start gap-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-sm border border-border bg-surface-1 text-text-secondary">
            <CategoryIcon icon={category.icon} />
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="text-page-title">{category.name}</h1>
            <p className="mt-1 text-[14px] leading-5 text-text-secondary">{category.description}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-pressed={favorite}
            aria-label={favorite ? "Unpin category" : "Pin category"}
            onClick={() => toggleFavorite(category.id)}
          >
            <Star className="size-4" strokeWidth={1.75} fill={favorite ? "currentColor" : "none"} />
          </Button>
        </div>

        <div className="sticky top-13 z-20 mt-6 border-y border-border bg-bg py-2">
          <div className="flex flex-wrap items-center gap-2">
            <p className="min-h-5 min-w-0 flex-1 truncate text-[13px]" role="status">
              {shareNote ? <span className="text-success">{shareNote}</span> : showError ? <span className="text-danger">{message}</span> : (
                <span className="text-text-secondary">
                  Editing · {converter.state.source.kind === "compound" ? "Compound" : sourceUnit?.name}
                  {canonical ? <span className="text-text-tertiary"> · base {canonical.symbol}</span> : null}
                </span>
              )}
            </p>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="hidden xl:inline-flex" aria-label={prefs.sidebarOpen ? "Hide categories" : "Show categories"} onClick={() => prefs.patch({ sidebarOpen: !prefs.sidebarOpen })}>
                <PanelLeft className="size-4" strokeWidth={1.75} />
              </Button>
              <PrecisionMenu />
              <Button variant="secondary" size="sm" onClick={converter.reset} aria-label="Reset">
                <RotateCcw className="size-3.5" strokeWidth={1.75} />
                <span className="hidden sm:inline">Reset</span>
              </Button>
              <CopyButton text={copyEverything()} label="Copy all values" className="border border-border bg-surface-1" />
              <Button
                variant="secondary"
                size="sm"
                aria-label="Copy share link"
                onClick={async () => {
                  const ok = await copyText(converter.shareUrl());
                  setShareNote(ok ? "Link copied" : "Could not copy");
                  window.setTimeout(() => setShareNote(""), 1200);
                }}
              >
                <Share className="size-3.5" strokeWidth={1.75} />
                <span className="hidden sm:inline">Share</span>
              </Button>
            </div>
          </div>
        </div>

        {category.context ? (
          <label className="mt-4 flex h-9 max-w-xs items-center gap-2 text-[13px] text-text-secondary">
            {category.context.label}
            <input
              value={converter.state.basePx}
              inputMode="decimal"
              aria-label={category.context.label}
              onChange={(event) => converter.editBase(event.target.value)}
              className="h-8 w-20 rounded-sm border border-border bg-bg px-2 text-right font-mono text-[15px] tracking-normal text-text-primary outline-none focus:border-accent focus:outline-none"
            />
            <span className="font-mono text-[12px] text-text-tertiary">{category.context.unitLabel}</span>
          </label>
        ) : null}

        <div className="no-scrollbar mt-4 flex gap-1.5 overflow-x-auto">
          {category.presets.map((preset) => {
            const unit = category.units.find((item) => item.id === preset.unitId);
            return (
              <button
                key={`${preset.unitId}-${preset.value}`}
                type="button"
                onClick={() => converter.applyPreset(preset.unitId, preset.value)}
                className="h-7 shrink-0 rounded-sm border border-border bg-surface-1 px-2 font-mono text-[12px] tracking-normal text-text-secondary transition-colors duration-150 hover:border-border-strong hover:bg-surface-2"
              >
                {preset.value} {unit?.symbol}
              </button>
            );
          })}
        </div>

        {(category.compounds ?? []).map((compound) => {
          const active = converter.state.source.kind === "compound" && converter.state.source.compoundId === compound.id;
          const split = converter.split(compound);
          const current = Object.fromEntries(compound.parts.map((part, index) => {
            if (active && converter.state.source.kind === "compound") return [part, converter.state.source.raws[part] ?? ""];
            const amount = split?.[index];
            return [part, amount ? formatDecimal(amount, formatting).text : ""];
          }));
          return (
            <section key={compound.id} className="mt-4 rounded-md border border-border bg-surface-1">
              <header className="flex h-9 items-center px-3 text-[12px] font-medium text-text-tertiary">{compound.label}</header>
              <div className={cn("grid gap-2 border-t border-border p-3", compound.parts.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
                {compound.parts.map((partId) => {
                  const unit = category.units.find((item) => item.id === partId);
                  return (
                    <label key={partId} className="block text-[12px] text-text-tertiary">
                      {unit?.symbol}
                      <input
                        value={current[partId] ?? ""}
                        inputMode="decimal"
                        aria-label={`${compound.label}, ${unit?.name ?? partId}`}
                        onChange={(event) => converter.editCompound(compound, partId, event.target.value, current)}
                        className="mt-1 h-11 w-full rounded-sm border border-border bg-bg px-2 text-right font-mono text-[16px] tracking-normal text-text-primary outline-none focus:border-accent focus:outline-none sm:h-8 sm:text-[15px]"
                      />
                    </label>
                  );
                })}
              </div>
            </section>
          );
        })}

        <div className="@container mt-4">
          <div className="columns-1 gap-3 @[960px]:columns-2">
            {systems.map((system) => {
              const units = orderUnits(category.units.filter((unit) => unit.system === system));
              return (
                <section key={system} className="mb-3 break-inside-avoid rounded-md border border-border bg-surface-1">
                  <header className="flex h-9 items-center justify-between px-3 text-[12px] font-medium text-text-tertiary">
                    {SYSTEM_LABELS[system]}
                    <span className="font-mono font-normal tracking-normal">{units.length}</span>
                  </header>
                  <div className="sm:grid sm:grid-cols-[minmax(0,1.35fr)_minmax(9rem,1fr)_5.25rem_1.75rem]">
                    {units.map((unit) => {
                      const view = rowPresentation(unit);
                      return (
                        <UnitRow
                          key={unit.id}
                          unit={unit}
                          source={converter.state.source.kind === "unit" && converter.state.source.unitId === unit.id}
                          invalid={view.invalid}
                          text={view.text}
                          approx={view.approx}
                          copyText={view.copyText}
                          readOnly={view.readOnly}
                          inputMode={converter.radix || category.inputMode === "text" ? "text" : "decimal"}
                          onFocus={() => setFocused(unit.id)}
                          onChange={(value) => {
                            setFocused(unit.id);
                            converter.editUnit(unit.id, value);
                          }}
                        />
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function PrecisionMenu() {
  const prefs = usePreferences();
  const label = prefs.mode === "significant" ? `${prefs.digits} sig` : `${prefs.digits} dp`;
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <Button variant="secondary" size="sm" aria-label="Precision">{label}</Button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content align="end" sideOffset={6} className="z-40 w-60 rounded-md border border-border-strong bg-surface-3 p-3 shadow-popover">
          <div className="grid grid-cols-2 gap-1">
            {(["significant", "decimal"] as const).map((mode) => (
              <button key={mode} type="button" onClick={() => prefs.patch({ mode, digits: mode === "significant" ? Math.max(1, prefs.digits) : prefs.digits })} className={cn("h-7 rounded-xs text-[13px]", prefs.mode === mode ? "bg-surface-secondary text-text-primary" : "text-text-tertiary")}>
                {mode === "significant" ? "Significant" : "Decimals"}
              </button>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-[12px] text-text-tertiary">{prefs.mode === "significant" ? "Digits" : "Places"}</span>
            <span className="flex items-center gap-2 font-mono text-[13px]">
              <button type="button" className="size-7 rounded-sm border border-border" onClick={() => prefs.patch({ digits: Math.max(prefs.mode === "significant" ? 1 : 0, prefs.digits - 1) })}>−</button>
              {prefs.digits}
              <button type="button" className="size-7 rounded-sm border border-border" onClick={() => prefs.patch({ digits: Math.min(prefs.mode === "significant" ? 15 : 12, prefs.digits + 1) })}>+</button>
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1">
            {(["auto", "standard", "scientific"] as const).map((notation) => (
              <button key={notation} type="button" onClick={() => prefs.patch({ notation })} className={cn("h-7 rounded-xs text-[12px] capitalize", prefs.notation === notation ? "bg-surface-secondary text-text-primary" : "text-text-tertiary")}>
                {notation}
              </button>
            ))}
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

function CategorySidebar({ activeId }: { activeId: string }) {
  const groups = ["everyday", "engineering", "digital", "practical"] as const;
  const labels = { everyday: "Everyday", engineering: "Engineering", digital: "Digital", practical: "Practical" };
  return (
    <nav className="sticky top-16 hidden max-h-[calc(100vh-5rem)] overflow-y-auto xl:block" aria-label="Categories">
      {groups.map((group) => (
        <div key={group} className="mb-4">
          <p className="px-2 text-[11px] font-medium tracking-normal text-text-quaternary">{labels[group]}</p>
          <ul className="mt-1">
            {categories.filter((item) => item.group === group).map((item) => (
              <li key={item.id}>
                <Link
                  href={`/convert/${item.id}/`}
                  aria-current={item.id === activeId ? "page" : undefined}
                  className={cn(
                    "flex h-8 items-center rounded-sm px-2 text-[13px]",
                    item.id === activeId ? "bg-surface-2 font-medium text-text-primary" : "text-text-tertiary hover:text-text-secondary",
                  )}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
