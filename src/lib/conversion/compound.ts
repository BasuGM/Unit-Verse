import type { Category, Compound } from "@/lib/units/types";
import { dec, type Dec } from "./decimal";
import { convertAll, fromCanonical, toCanonical, type ConversionContext, type ValueStatus } from "./engine";
import { parseDecimalInput } from "./parse";

export type CompoundResult = {
  status: ValueStatus;
  message?: string;
  canonical?: Dec;
};

export function compoundToCanonical(
  category: Category,
  compound: Compound,
  raws: Record<string, string>,
  context: ConversionContext = {},
): CompoundResult {
  let canonical = dec(0);
  let any = false;
  for (const unitId of compound.parts) {
    const unit = category.units.find((item) => item.id === unitId);
    const raw = raws[unitId] ?? "";
    if (!unit) return { status: "invalid", message: "Unknown compound part" };
    const parsed = parseDecimalInput(raw);
    if (parsed.status === "empty") continue;
    if (parsed.status !== "ok") {
      const message = parsed.status === "invalid"
        ? parsed.message
        : parsed.status === "incomplete"
          ? "Keep typing a number"
          : "Out of range";
      return { status: parsed.status, message };
    }
    any = true;
    canonical = canonical.add(toCanonical(unit, parsed.value, context));
  }
  if (!any) return { status: "empty", message: "Enter a value" };
  if (!canonical.isFinite()) return { status: "out-of-range", message: "Out of range" };
  const min = category.domain?.minCanonical;
  if (min !== undefined && canonical.lt(min)) {
    return { status: "out-of-range", message: category.domain?.message ?? "Outside the valid range" };
  }
  return { status: "ok", canonical };
}

/** Split a canonical quantity into compound parts. Sign sits on the first non-zero part. */
export function splitCompound(category: Category, compound: Compound, canonical: Dec, context: ConversionContext = {}): Dec[] {
  const sign = canonical.isNeg() ? dec(-1) : dec(1);
  let remaining = canonical.abs();
  const parts: Dec[] = [];
  compound.parts.forEach((unitId, index) => {
    const unit = category.units.find((item) => item.id === unitId);
    if (!unit) {
      parts.push(dec(0));
      return;
    }
    const inUnit = fromCanonical(unit, remaining, context);
    const amount = inUnit.status === "ok" ? inUnit.value : dec(0);
    if (index === compound.parts.length - 1) {
      parts.push(amount);
      remaining = dec(0);
      return;
    }
    const whole = amount.floor();
    parts.push(whole);
    const consumed = toCanonical(unit, whole, context);
    remaining = remaining.sub(consumed);
  });
  const target = parts.findIndex((part) => !part.isZero());
  const signedAt = target === -1 ? 0 : target;
  return parts.map((part, index) => (index === signedAt ? part.mul(sign) : part));
}

export function conversionFromCanonical(category: Category, canonical: Dec, context: ConversionContext = {}) {
  const source = category.units.find((unit) => unit.id === category.canonicalUnitId) ?? category.units[0];
  if (!source) return convertAll(category, category.units[0]!, "0", context);
  const units = Object.fromEntries(category.units.map((unit) => [unit.id, fromCanonical(unit, canonical, context)]));
  return { status: "ok" as const, canonical, units };
}
