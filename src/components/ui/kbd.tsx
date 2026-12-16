export function Kbd({ children }: { children: string }) {
  return (
    <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded-xs border border-border bg-surface-2 px-1 font-sans text-[11px] leading-none font-medium tracking-normal text-text-tertiary">
      {children}
    </kbd>
  );
}
