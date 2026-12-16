import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Field({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-9 w-full rounded-sm border border-border bg-bg px-2.5 text-[16px] text-text-primary outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-text-quaternary focus:border-accent focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_25%,transparent)] focus:outline-none disabled:text-text-quaternary sm:h-8 sm:text-[15px]",
        className,
      )}
      {...props}
    />
  );
}
