"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { copyText } from "@/lib/conversion/copy";
import { cn } from "@/lib/cn";

export function CopyButton({
  text,
  label,
  className,
  disabled,
}: {
  text: string;
  label: string;
  className?: string;
  disabled?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      aria-label={copied ? `${label} copied` : label}
      disabled={disabled || text.length === 0}
      onClick={async () => {
        const ok = await copyText(text);
        if (!ok) return;
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1200);
      }}
      className={cn(
        "inline-flex size-7 items-center justify-center rounded-sm text-text-tertiary transition-colors duration-150 hover:bg-surface-2 hover:text-text-primary disabled:pointer-events-none disabled:text-text-quaternary",
        className,
      )}
    >
      {copied ? <Check className="size-3.5" strokeWidth={1.75} /> : <Copy className="size-3.5" strokeWidth={1.75} />}
      <span className="sr-only" aria-live="polite">{copied ? "Copied" : ""}</span>
    </button>
  );
}
