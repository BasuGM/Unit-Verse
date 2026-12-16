import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const variants = {
  secondary:
    "border border-border bg-surface-1 text-text-primary hover:border-border-strong hover:bg-surface-2",
  ghost: "text-text-secondary hover:bg-surface-2 hover:text-text-primary",
  brand: "bg-brand text-white hover:bg-accent-hover",
} as const;

const sizes = {
  sm: "h-7 px-2",
  md: "h-8 px-2.5",
  icon: "size-7",
} as const;

export function Button({
  variant = "secondary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-sm text-[13px] leading-5 font-medium transition-[color,background-color,border-color] duration-150 disabled:pointer-events-none disabled:text-text-quaternary",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
