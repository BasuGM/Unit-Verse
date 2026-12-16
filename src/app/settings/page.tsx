"use client";

import type { ReactNode } from "react";
import { PageContainer } from "@/components/page-container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { useTheme } from "@/components/theme-provider";
import { usePreferences, type Preferences } from "@/stores/preferences";

export default function SettingsPage() {
  const prefs = usePreferences();
  const { theme, setTheme } = useTheme();

  return (
    <main id="content">
      <PageContainer className="py-8">
        <h1 className="text-page-title">Settings</h1>
        <p className="mt-2 max-w-xl text-[15px] text-text-secondary">
          Appearance and number formatting stay on this device.
        </p>
        <div className="mt-8 max-w-2xl divide-y divide-border overflow-hidden rounded-md border border-border bg-surface-1">
          <Setting label="Theme">
            <Choice
              value={theme ?? ""}
              options={[["dark", "Dark"], ["light", "Light"], ["system", "System"]]}
              onChange={setTheme}
            />
          </Setting>
          <Setting label="Precision">
            <Choice
              value={prefs.mode}
              options={[["significant", "Significant"], ["decimal", "Decimals"]]}
              onChange={(mode) => prefs.patch({ mode: mode as Preferences["mode"] })}
            />
          </Setting>
          <Setting label={prefs.mode === "significant" ? "Significant digits" : "Decimal places"}>
            <span className="flex items-center gap-2 font-mono text-[13px]">
              <Button size="icon" variant="secondary" aria-label="Decrease" onClick={() => prefs.patch({ digits: Math.max(prefs.mode === "significant" ? 1 : 0, prefs.digits - 1) })}>−</Button>
              {prefs.digits}
              <Button size="icon" variant="secondary" aria-label="Increase" onClick={() => prefs.patch({ digits: Math.min(prefs.mode === "significant" ? 15 : 12, prefs.digits + 1) })}>+</Button>
            </span>
          </Setting>
          <Setting label="Notation">
            <Choice
              value={prefs.notation}
              options={[["auto", "Auto"], ["standard", "Standard"], ["scientific", "Scientific"]]}
              onChange={(notation) => prefs.patch({ notation: notation as Preferences["notation"] })}
            />
          </Setting>
          <Setting label="Grouping">
            <Choice
              value={prefs.grouping}
              options={[["intl", "International"], ["indian", "Indian"], ["none", "None"]]}
              onChange={(grouping) => prefs.patch({ grouping: grouping as Preferences["grouping"] })}
            />
          </Setting>
          <Setting label="Trailing zeros">
            <Choice
              value={prefs.trimZeros ? "hide" : "show"}
              options={[["hide", "Hide"], ["show", "Show"]]}
              onChange={(value) => prefs.patch({ trimZeros: value === "hide" })}
            />
          </Setting>
          <Setting label="Unit order">
            <Choice
              value={prefs.systemOrder}
              options={[["common", "Common"], ["metric-first", "Metric"], ["imperial-first", "Imperial"]]}
              onChange={(systemOrder) => prefs.patch({ systemOrder: systemOrder as Preferences["systemOrder"] })}
            />
          </Setting>
        </div>
        <Button className="mt-4" variant="secondary" onClick={() => { prefs.reset(); setTheme("dark"); }}>
          Reset to defaults
        </Button>
      </PageContainer>
    </main>
  );
}

function Setting({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 px-4 py-3 sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:py-0">
      <span className="text-[14px] text-text-primary">{label}</span>
      {children}
    </div>
  );
}

function Choice({ value, options, onChange }: { value: string; options: string[][]; onChange: (value: string) => void }) {
  return (
    <div className="flex gap-1">
      {options.map(([id, label]) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => onChange(id ?? "")}
          className={cn("h-7 rounded-sm px-2 text-[13px] font-medium", value === id ? "bg-surface-tertiary text-text-primary" : "text-text-tertiary hover:text-text-secondary")}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
