import type { Exactness } from "@/lib/units/types";
import { cn } from "@/lib/cn";

const styles: Record<Exactness, string> = {
  exact: "text-text-tertiary",
  defined: "text-text-secondary",
  approximate: "text-warning",
  regional: "text-warning",
};

const labels: Record<Exactness, string> = {
  exact: "Exact",
  defined: "Defined",
  approximate: "Approximate",
  regional: "Regional",
};

export function ExactnessBadge({ value }: { value: Exactness }) {
  return (
    <span className={cn("text-[11px] leading-[1.4] font-medium tracking-normal", styles[value])}>
      {labels[value]}
    </span>
  );
}
