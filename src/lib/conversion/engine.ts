import type { Category, Unit } from "@/lib/units/types";
import { divFactor, mulFactor, splitFactor, type Dec } from "./decimal";
import { formatRadix, parseRadix } from "./radix";
import { parseDecimalInput, type ParseResult } from "./parse";

export type ValueStatus = "empty" | "incomplete" | "invalid" | "out-of-range" | "undefined" | "ok";

export type UnitValue =
  | { status: "ok"; value: Dec }
  | { status: Exclude<ValueStatus, "ok">; message: string };

export type ConversionContext = {
  basePx?: Dec;
};

export type Conversion = {
  status: ValueStatus;
  message?: string;
  canonical?: Dec;
  units: Record<string, UnitValue>;
};

export type RadixConversion = {
  status: ValueStatus;
  message?: string;
  texts: Record<string, string | null>;
};

const FAILURE: Record<Exclude<ParseResult["status"], "ok">, string> = {
  empty: "Enter a value",
  incomplete: "Keep typing a number",
  invalid: "Invalid number",
  "out-of-range": "Out of range",
};

export function convertAll(
  category: Category,
  source: Unit,
  raw: string,
  context: ConversionContext = {},
): Conversion {
  const parsed = parseDecimalInput(raw);
  if (parsed.status !== "ok") {
    const message = parsed.status === "invalid" ? parsed.message : FAILURE[parsed.status];
    return failAll(category, parsed.status, message);
  }
  if (source.strategy.kind === "contextual") {
    const problem = baseProblem(context.basePx);
    if (problem) return failAll(category, "invalid", problem);
  }

  let canonical: Dec;
  try {
    canonical = toCanonical(source, parsed.value, context);
  } catch (error) {
    const message = error instanceof Error && error.message === "zero" ? "Undefined (division by zero)" : "Undefined";
    return failAll(category, "undefined", message);
  }
  if (!canonical.isFinite()) return failAll(category, "out-of-range", "Out of range");

  const domain = domainMessage(category, canonical);
  if (domain) return failAll(category, "out-of-range", domain);

  const units: Record<string, UnitValue> = {};
  for (const unit of category.units) units[unit.id] = fromCanonical(unit, canonical, context);
  return { status: "ok", canonical, units };
}

export function toCanonical(unit: Unit, value: Dec, context: ConversionContext): Dec {
  const strategy = unit.strategy;
  if (strategy.kind === "linear") return mulFactor(value, strategy.factor);
  if (strategy.kind === "affine") return mulFactor(value.add(strategy.offset), strategy.factor);
  if (strategy.kind === "reciprocal") {
    if (value.isZero()) throw new Error("zero");
    return divideBy(strategy.factor, value);
  }
  if (strategy.kind === "contextual") {
    const base = requiredBase(context.basePx);
    return mulFactor(value.mul(base), strategy.factor);
  }
  throw new Error("not a decimal unit");
}

export function fromCanonical(unit: Unit, canonical: Dec, context: ConversionContext): UnitValue {
  const strategy = unit.strategy;
  try {
    if (strategy.kind === "linear") return finite(divFactor(canonical, strategy.factor));
    if (strategy.kind === "affine") return finite(divFactor(canonical, strategy.factor).sub(strategy.offset));
    if (strategy.kind === "reciprocal") {
      if (canonical.isZero()) return { status: "undefined", message: "Infinite" };
      return finite(divideBy(strategy.factor, canonical));
    }
    if (strategy.kind === "contextual") {
      const problem = baseProblem(context.basePx);
      if (problem) return { status: "invalid", message: problem };
      return finite(divFactor(canonical, strategy.factor).div(requiredBase(context.basePx)));
    }
  } catch (error) {
    const message = error instanceof Error && error.message === "zero" ? "Undefined (division by zero)" : "Undefined";
    return { status: "undefined", message };
  }
  return { status: "invalid", message: "Unsupported unit" };
}

export function convertRadix(category: Category, source: Unit, raw: string): RadixConversion {
  if (source.strategy.kind !== "radix") {
    return { status: "invalid", message: "Unsupported unit", texts: {} };
  }
  const parsed = parseRadix(raw, source.strategy.base);
  if (parsed.status !== "ok") {
    const message = parsed.status === "empty"
      ? "Enter a value"
      : parsed.status === "incomplete"
        ? "Keep typing an integer"
        : parsed.message;
    return { status: parsed.status, message, texts: {} };
  }
  const texts: Record<string, string | null> = {};
  for (const unit of category.units) {
    texts[unit.id] = unit.strategy.kind === "radix" ? formatRadix(parsed.value, unit.strategy.base) : null;
  }
  return { status: "ok", texts };
}

/** canonical = numerator / (denominator * value) */
function divideBy(factor: string, value: Dec): Dec {
  if (value.isZero()) throw new Error("zero");
  const { num, den } = splitFactor(factor);
  return num.div(value.mul(den));
}

function requiredBase(base: Dec | undefined): Dec {
  const problem = baseProblem(base);
  if (problem || !base) throw new Error("context");
  return base;
}

function baseProblem(base: Dec | undefined): string | null {
  if (!base || !base.isFinite() || base.lte(0)) return "Set a base size above zero";
  return null;
}

function domainMessage(category: Category, canonical: Dec): string | null {
  const min = category.domain?.minCanonical;
  if (min !== undefined && canonical.lt(min)) return category.domain?.message ?? "Outside the valid range";
  return null;
}

function finite(value: Dec): UnitValue {
  if (!value.isFinite()) return { status: "out-of-range", message: "Out of range" };
  return { status: "ok", value };
}

function failAll(category: Category, status: Exclude<ValueStatus, "ok">, message: string): Conversion {
  const units: Record<string, UnitValue> = {};
  for (const unit of category.units) units[unit.id] = { status, message };
  return { status, message, units };
}
