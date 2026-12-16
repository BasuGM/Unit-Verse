"use client";

import { useSearchParams } from "next/navigation";
import { ConverterWorkspace } from "@/features/converter/converter-workspace";
import type { Category } from "@/lib/units/types";
import { stateFromSearch } from "@/lib/url";

export function ConverterFromUrl({ category }: { category: Category }) {
  const params = useSearchParams();
  return (
    <ConverterWorkspace
      category={category}
      initial={stateFromSearch(category, params)}
      search={params.toString()}
    />
  );
}
