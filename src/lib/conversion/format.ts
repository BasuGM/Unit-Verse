import { D, type Dec } from "./decimal";

export type PrecisionMode = "significant" | "decimal";
export type Notation = "auto" | "standard" | "scientific";
export type Grouping = "intl" | "indian" | "none";

export type FormatPrefs = {
  mode: PrecisionMode;
  digits: number;
  notation: Notation;
  grouping: Grouping;
  trimZeros: boolean;
};

export const DEFAULT_FORMAT: FormatPrefs = {
  mode: "significant",
  digits: 10,
  notation: "auto",
  grouping: "intl",
  trimZeros: true,
};

/** Narrow no-break space. Unambiguous in the parser, unlike a lone comma. */
const GROUP = "\u202f";

export function clampDigits(mode: PrecisionMode, digits: number): number {
  if (mode === "decimal") return Math.min(12, Math.max(0, Math.trunc(digits)));
  return Math.min(15, Math.max(1, Math.trunc(digits)));
}

export function formatDecimal(value: Dec, prefs: FormatPrefs): { text: string; rounded: boolean } {
  if (!value.isFinite()) return { text: "", rounded: false };
  const digits = clampDigits(prefs.mode, prefs.digits);
  const collapsed = prefs.mode === "decimal" && !value.isZero() && value.toDecimalPlaces(digits).isZero();
  const scientific = collapsed || wantsScientific(value, prefs.notation);
  const text = scientific
    ? trimIf(scientificText(value, collapsed ? "significant" : prefs.mode, collapsed ? Math.max(digits, 1) : digits), prefs.trimZeros)
    : trimIf(fixedText(roundFixed(value, prefs.mode, digits), prefs.grouping), prefs.trimZeros);
  return { text, rounded: isRounded(text, value) };
}

function roundFixed(value: Dec, mode: PrecisionMode, digits: number): Dec {
  return mode === "significant" ? value.toSignificantDigits(digits) : value.toDecimalPlaces(digits);
}

function wantsScientific(value: Dec, notation: Notation): boolean {
  if (notation === "scientific") return true;
  if (notation === "standard") return false;
  if (value.isZero()) return false;
  return value.e >= 15 || value.e < -6;
}

function fixedText(value: Dec, grouping: Grouping): string {
  const negative = value.isNeg() && !value.isZero();
  const [intPart = "0", frac] = value.abs().toFixed().split(".");
  const grouped = groupInteger(intPart, grouping);
  return `${negative ? "-" : ""}${grouped}${frac !== undefined ? `.${frac}` : ""}`;
}

function scientificText(value: Dec, mode: PrecisionMode, digits: number): string {
  const places = mode === "significant" ? Math.max(0, digits - 1) : digits;
  return value.toExponential(places).replace("e+", "e");
}

function trimIf(text: string, enabled: boolean): string {
  if (!enabled) return text;
  const [body, exp] = text.split("e");
  if (!body?.includes(".")) return text;
  const trimmed = body.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  return exp === undefined ? trimmed : `${trimmed}e${exp}`;
}

export function groupInteger(intPart: string, grouping: Grouping): string {
  if (grouping === "none" || intPart.length <= 3) return intPart;
  if (grouping === "intl") return intPart.replace(/\B(?=(\d{3})+(?!\d))/g, GROUP);
  const last = intPart.slice(-3);
  let rest = intPart.slice(0, -3);
  const parts = [last];
  while (rest.length > 2) {
    parts.unshift(rest.slice(-2));
    rest = rest.slice(0, -2);
  }
  if (rest) parts.unshift(rest);
  return parts.join(GROUP);
}

export function formatForEdit(value: Dec): string {
  if (!value.isFinite()) return "";
  if (value.isZero()) return "0";
  if (value.e > 20 || value.e < -6) {
    return value.toExponential(20).replace("e+", "e").replace(/(\.\d*?)0+e/, "$1e").replace(/\.e/, "e");
  }
  return value.toSignificantDigits(40).toFixed();
}

export function formatForCopy(value: Dec, prefs: FormatPrefs): string {
  return formatDecimal(value, { ...prefs, grouping: "none" }).text;
}

function isRounded(text: string, value: Dec): boolean {
  if (value.isZero()) return false;
  try {
    const displayed = new D(text.replaceAll(GROUP, "").replaceAll(" ", ""));
    return !displayed.eq(value);
  } catch {
    return true;
  }
}
