"use client";

import * as Tooltip from "@radix-ui/react-tooltip";
import { Info } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { cn } from "@/lib/cn";
import type { Unit } from "@/lib/units/types";

export function UnitRow({
  unit,
  source,
  invalid,
  text,
  approx,
  copyText,
  readOnly,
  inputMode,
  onFocus,
  onChange,
}: {
  unit: Unit;
  source: boolean;
  invalid: boolean;
  text: string;
  approx: boolean;
  copyText: string;
  readOnly: boolean;
  inputMode: "decimal" | "text";
  onFocus: () => void;
  onChange: (value: string) => void;
}) {
  const id = `unit-${unit.id}`;
  return (
    <div className={cn("grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-2 gap-y-1.5 border-t border-border px-3 py-2.5 sm:col-span-4 sm:h-11 sm:grid-cols-subgrid sm:gap-y-0 sm:py-0", source && "source-mark bg-surface-2/60")}>
      <div className="flex min-w-0 items-center gap-1.5">
        <label htmlFor={id} className={cn("min-w-0 flex-1 truncate text-[14px] leading-5", source ? "font-medium text-text-primary" : "text-text-secondary")}>
          {unit.name}
        </label>
        {unit.note ? <UnitNote name={unit.name} note={unit.note} /> : null}
      </div>
      <span className="shrink-0 font-mono text-[12px] tracking-normal text-text-tertiary sm:hidden">{unit.symbol}</span>
      <div className="sm:hidden">
        <CopyButton text={copyText} label={`Copy ${unit.name}`} disabled={!copyText} />
      </div>
      <div className="relative col-span-3 sm:col-span-1">
          <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-2 w-3 -translate-y-1/2 text-center font-mono text-[12px] text-text-tertiary">
            {approx ? "≈" : ""}
          </span>
          <input
            id={id}
            inputMode={inputMode}
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            readOnly={readOnly}
            aria-invalid={invalid || undefined}
            value={text}
            onFocus={onFocus}
            onChange={(event) => onChange(event.target.value)}
            className={cn(
              "h-11 w-full rounded-sm border border-border bg-bg pr-2 pl-6 text-right font-mono text-[16px] tracking-normal text-text-primary outline-none focus:border-accent focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_25%,transparent)] focus:outline-none sm:h-8 sm:text-[15px]",
              invalid && "border-danger text-danger focus:border-danger",
              readOnly && "text-text-tertiary",
            )}
          />
      </div>
      <span className="hidden truncate font-mono text-[13px] tracking-normal text-text-tertiary sm:block" title={unit.symbol}>
        {unit.symbol}
      </span>
      <div className="hidden justify-self-end sm:block">
        <CopyButton text={copyText} label={`Copy ${unit.name}`} disabled={!copyText} />
      </div>
    </div>
  );
}

function UnitNote({ name, note }: { name: string; note: string }) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        <button type="button" className="text-text-quaternary hover:text-text-tertiary" aria-label={`Note for ${name}`}>
          <Info className="size-3" strokeWidth={1.75} />
        </button>
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content side="top" className="z-40 max-w-64 rounded-md border border-border-strong bg-surface-3 px-2.5 py-2 text-[12px] leading-[1.4] tracking-normal text-text-secondary shadow-popover">
          {note}
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
