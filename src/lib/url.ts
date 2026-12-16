import { z } from "zod";
import { withBasePath } from "@/lib/base-path";
import type { Category } from "@/lib/units/types";

const paramText = z.string().max(80);

export type ConverterSource =
  | { kind: "unit"; unitId: string; raw: string }
  | { kind: "compound"; compoundId: string; raws: Record<string, string> };

export type ConverterState = {
  source: ConverterSource;
  basePx: string;
};

export function defaultConverterState(category: Category): ConverterState {
  return {
    source: { kind: "unit", unitId: category.defaultInput.unitId, raw: category.defaultInput.value },
    basePx: category.context?.defaultValue ?? "16",
  };
}

export function stateFromSearch(category: Category, params: URLSearchParams): ConverterState {
  const fallback = defaultConverterState(category);
  const basePx = readBase(category, params) ?? fallback.basePx;
  const compoundId = readText(params, "compound");
  if (compoundId) {
    const compound = category.compounds?.find((item) => item.id === compoundId);
    if (compound) {
      const raws: Record<string, string> = {};
      let valid = true;
      for (const part of compound.parts) {
        const value = readText(params, part);
        if (value === null) valid = false;
        else raws[part] = value;
      }
      if (valid) return { source: { kind: "compound", compoundId, raws }, basePx };
    }
  }
  const unitId = readText(params, "unit");
  const value = readText(params, "value");
  if (unitId && value !== null && category.units.some((unit) => unit.id === unitId)) {
    return { source: { kind: "unit", unitId, raw: value }, basePx };
  }
  return { ...fallback, basePx };
}

/** Built from converter state, not from the address bar. */
export function buildConverterQuery(category: Category, state: ConverterState): string {
  const params = new URLSearchParams();
  const source = state.source;
  if (source.kind === "compound") {
    const compound = category.compounds?.find((item) => item.id === source.compoundId);
    if (!compound) return "";
    params.set("compound", compound.id);
    for (const part of compound.parts) params.set(part, source.raws[part] ?? "");
  } else {
    params.set("unit", source.unitId);
    params.set("value", source.raw);
  }
  if (category.context) params.set("base", state.basePx);
  return params.toString();
}

export function buildShareUrl(origin: string, category: Category, state: ConverterState): string {
  const query = buildConverterQuery(category, state);
  const path = withBasePath(`/convert/${category.id}/`);
  return `${origin}${path}${query ? `?${query}` : ""}`;
}

function readText(params: URLSearchParams, key: string): string | null {
  const value = params.get(key);
  if (value === null) return null;
  const parsed = paramText.safeParse(value);
  return parsed.success ? parsed.data : null;
}

function readBase(category: Category, params: URLSearchParams): string | null {
  if (!category.context) return null;
  return readText(params, "base");
}
