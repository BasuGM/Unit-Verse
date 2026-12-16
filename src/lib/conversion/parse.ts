import { D, type Dec } from "./decimal";

export const MAX_INPUT_LENGTH = 64;
export const MAX_EXPONENT = 1000;

export type ParseStatus = "empty" | "incomplete" | "invalid" | "out-of-range" | "ok";

export type ParseResult =
  | { status: "empty" }
  | { status: "incomplete" }
  | { status: "invalid"; message: string }
  | { status: "out-of-range"; message: string }
  | { status: "ok"; value: Dec };

const INCOMPLETE =
  /^[+-]?$|^[+-]?\.$|[eE][+-]?$|,$/;

/**
 * Decimal point is `.` when it is the only separator.
 * Commas are grouping marks, and a single comma with no decimal point is
 * rejected rather than guessed (it is also a common decimal comma).
 * Spaces (including narrow no-break spaces) are grouping marks only.
 */
export function parseDecimalInput(raw: string): ParseResult {
  const trimmed = raw.trim();
  if (trimmed.length === 0) return { status: "empty" };
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { status: "invalid", message: "Number is too long" };
  }
  if (INCOMPLETE.test(trimmed)) return { status: "incomplete" };

  const underscored = stripUnderscores(trimmed);
  if (!underscored.ok) return { status: "invalid", message: underscored.message };

  const expSplit = splitExponent(underscored.text);
  if (!expSplit.ok) return expSplit.status === "invalid"
    ? { status: "invalid", message: expSplit.message }
    : { status: "out-of-range", message: expSplit.message };

  const mantissa = resolveMantissa(expSplit.mantissa);
  if (!mantissa.ok) return { status: "invalid", message: mantissa.message };

  const numeric = expSplit.exponent === null ? mantissa.text : `${mantissa.text}e${expSplit.exponent}`;
  let value: Dec;
  try {
    value = new D(numeric);
  } catch {
    return { status: "invalid", message: "Invalid number" };
  }
  if (!value.isFinite()) return { status: "out-of-range", message: "Out of range" };
  if (Math.abs(value.e) > MAX_EXPONENT) {
    return { status: "out-of-range", message: "Out of range" };
  }
  return { status: "ok", value };
}

function stripUnderscores(input: string): { ok: true; text: string } | { ok: false; message: string } {
  if (!input.includes("_")) return { ok: true, text: input };
  if (/^_|_$|__|_[^\d]|[^\d]_/.test(input.replace(/^[+-]/, ""))) {
    return { ok: false, message: "Invalid number" };
  }
  return { ok: true, text: input.replace(/_/g, "") };
}

function splitExponent(
  input: string,
):
  | { ok: true; mantissa: string; exponent: string | null }
  | { ok: false; status: "invalid" | "out-of-range"; message: string } {
  const match = input.match(/^(.+?)[eE](.*)$/);
  if (!match) return { ok: true, mantissa: input, exponent: null };
  const exponent = match[2] ?? "";
  if (!/^[+-]?\d+$/.test(exponent)) {
    return { ok: false, status: "invalid", message: "Invalid number" };
  }
  const magnitude = Number(exponent);
  if (!Number.isFinite(magnitude) || Math.abs(magnitude) > MAX_EXPONENT) {
    return { ok: false, status: "out-of-range", message: "Out of range" };
  }
  return { ok: true, mantissa: match[1] ?? "", exponent };
}

function resolveMantissa(input: string): { ok: true; text: string } | { ok: false; message: string } {
  const compact = input.replace(/[\u202f\u00a0]/g, " ");
  if (!/^[+-]?[\d., ]*$/.test(compact) || compact === "+" || compact === "-") {
    return { ok: false, message: "Invalid number" };
  }
  const sign = compact.startsWith("-") ? "-" : "";
  const body = compact.replace(/^[+-]/, "");
  if (body.includes(" ") && (body.includes(",") || /[.,].* | .*[.,]/.test(body))) {
    return { ok: false, message: "Malformed grouping" };
  }

  const hasComma = body.includes(",");
  const hasDot = body.includes(".");

  if (hasComma && hasDot) {
    const lastComma = body.lastIndexOf(",");
    const lastDot = body.lastIndexOf(".");
    const decimalAt = Math.max(lastComma, lastDot);
    const groupChar = decimalAt === lastComma ? "." : ",";
    const intPart = body.slice(0, decimalAt);
    const fracPart = body.slice(decimalAt + 1);
    if (fracPart.includes(",") || fracPart.includes(".") || fracPart.includes(" ")) {
      return { ok: false, message: "Malformed number" };
    }
    if (!/^\d*$/.test(fracPart)) return { ok: false, message: "Malformed number" };
    const integer = ungroup(intPart, groupChar);
    if (integer.status !== "ok") return { ok: false, message: integer.message };
    return { ok: true, text: `${sign}${integer.text || "0"}.${fracPart || "0"}` };
  }

  if (hasDot) {
    if ((body.match(/\./g) ?? []).length > 1) {
      return { ok: false, message: "Malformed number" };
    }
    const [intPart, fracPart = ""] = body.split(".");
    if (intPart?.includes(",")) return { ok: false, message: "Malformed number" };
    const integer = ungroup(intPart ?? "", " ");
    if (integer.status !== "ok") return { ok: false, message: integer.message };
    if (!/^\d*$/.test(fracPart)) return { ok: false, message: "Malformed number" };
    return { ok: true, text: `${sign}${integer.text || "0"}.${fracPart || "0"}` };
  }

  if (hasComma) {
    const commas = body.match(/,/g)?.length ?? 0;
    if (commas === 1) {
      return {
        ok: false,
        message: "Ambiguous comma. Use a decimal point, such as 1234 or 1,234.0",
      };
    }
    const integer = ungroup(body, ",");
    if (integer.status !== "ok") return { ok: false, message: integer.message };
    return { ok: true, text: `${sign}${integer.text || "0"}` };
  }

  const integer = ungroup(body, " ");
  if (integer.status !== "ok") return { ok: false, message: integer.message };
  return { ok: true, text: `${sign}${integer.text || "0"}` };
}

function ungroup(
  intPart: string,
  sep: "," | "." | " ",
): { status: "ok"; text: string } | { status: "bad"; message: string } {
  if (!intPart.includes(sep)) {
    return /^\d*$/.test(intPart)
      ? { status: "ok", text: intPart }
      : { status: "bad", message: "Malformed number" };
  }
  const parts = intPart.split(sep);
  if (parts.some((part) => !/^\d+$/.test(part))) {
    return { status: "bad", message: "Malformed grouping" };
  }
  const intl =
    parts.slice(1).every((part) => part.length === 3) &&
    parts[0]!.length >= 1 &&
    parts[0]!.length <= 3;
  const indian = sep === "," || sep === " " ? isIndian(parts) : false;
  if (intl || indian) return { status: "ok", text: parts.join("") };
  return { status: "bad", message: "Malformed grouping" };
}

function isIndian(parts: string[]): boolean {
  if (parts.length < 3) return false;
  if (parts[parts.length - 1]!.length !== 3) return false;
  const middle = parts.slice(1, -1);
  if (!middle.every((part) => part.length === 2)) return false;
  const first = parts[0]!.length;
  return first >= 1 && first <= 2;
}
