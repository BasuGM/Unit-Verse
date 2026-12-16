import Link from "next/link";
import { cn } from "@/lib/cn";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2 text-text-primary", className)}>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" className="shrink-0">
        <circle cx="9" cy="9" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="13.1" cy="5.1" r="1.35" fill="currentColor" />
      </svg>
      <span className="text-[15px] leading-5 font-semibold tracking-[-0.011em]">UnitVerse</span>
    </Link>
  );
}
