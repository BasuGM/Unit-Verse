export type RadixBase = 2 | 8 | 10 | 16;

export type RadixResult =
  | { status: "empty" }
  | { status: "incomplete" }
  | { status: "invalid"; message: string }
  | { status: "out-of-range"; message: string }
  | { status: "ok"; value: bigint };

const MAX_BITS = 256;
const PREFIX: Record<RadixBase, string> = { 2: "0b", 8: "0o", 10: "", 16: "0x" };

export function parseRadix(raw: string, base: RadixBase): RadixResult {
  const trimmed = raw.trim().replace(/[\u202f\u00a0]/g, " ");
  if (trimmed.length === 0) return { status: "empty" };
  if (trimmed.length > 320) return { status: "invalid", message: "Number is too long" };
  if (/^[+-]?$/.test(trimmed) || /^[+-]?0[box]$/i.test(trimmed)) return { status: "incomplete" };

  let body = trimmed;
  const sign = body.startsWith("-") ? BigInt(-1) : BigInt(1);
  if (body.startsWith("+") || body.startsWith("-")) body = body.slice(1);
  const prefixed = body.match(/^0([box])(.*)$/i);
  if (prefixed) {
    const marker = prefixed[1]!.toLowerCase();
    const expected = base === 2 ? "b" : base === 8 ? "o" : base === 16 ? "x" : "";
    if (marker !== expected) return { status: "invalid", message: "Prefix does not match this base" };
    body = prefixed[2] ?? "";
    if (body.length === 0) return { status: "incomplete" };
  }
  body = body.replace(/[ _]/g, "");
  if (body.length === 0) return { status: "incomplete" };
  if (body.includes(".") || body.includes(",")) {
    return { status: "invalid", message: "Integers only" };
  }
  const alphabet = "0123456789abcdef".slice(0, base);
  if (![...body.toLowerCase()].every((char) => alphabet.includes(char))) {
    return { status: "invalid", message: `Digits must be valid for base ${base}` };
  }
  let value: bigint;
  try {
    value = BigInt(PREFIX[base] + body.toLowerCase()) * sign;
  } catch {
    return { status: "invalid", message: "Invalid integer" };
  }
  if (bitLength(value) > MAX_BITS) {
    return { status: "out-of-range", message: "Exceeds 256 bits" };
  }
  return { status: "ok", value };
}

export function formatRadix(value: bigint, base: RadixBase): string {
  const negative = value < BigInt(0);
  const digits = (negative ? -value : value).toString(base);
  const width = base === 8 ? 3 : base === 10 ? 3 : 4;
  const grouped = digits.replace(new RegExp(`\\B(?=(.{${width}})+$)`, "g"), " ");
  return `${negative ? "-" : ""}${grouped}`;
}

function bitLength(value: bigint): number {
  const abs = value < BigInt(0) ? -value : value;
  if (abs === BigInt(0)) return 1;
  return abs.toString(2).length;
}
