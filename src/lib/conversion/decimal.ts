import Decimal from "decimal.js";

/** Enough precision that a bounded input round-trips through exact factors. */
export const D = Decimal.clone({
  precision: 80,
  rounding: Decimal.ROUND_HALF_EVEN,
  toExpNeg: -1_000_000,
  toExpPos: 1_000_000,
});

export type Dec = Decimal.Instance;

export function dec(value: Decimal.Value): Dec {
  return new D(value);
}

export function isPiToken(token: string): boolean {
  return token === "pi";
}

export function tokenToDecimal(token: string): Dec {
  if (isPiToken(token)) return D.acos(-1);
  return new D(token);
}

/**
 * Factor grammar: a decimal (`0.0254`, `1e-7`) or a single ratio (`5/9`, `180/pi`).
 * Ratios are applied as multiply-then-divide so terminating values stay exact.
 */
export function splitFactor(factor: string): { num: Dec; den: Dec } {
  const slash = factor.indexOf("/");
  if (slash === -1) return { num: tokenToDecimal(factor), den: dec(1) };
  const left = factor.slice(0, slash);
  const right = factor.slice(slash + 1);
  if (!left || !right || right.includes("/")) {
    throw new Error(`Invalid factor: ${factor}`);
  }
  return { num: tokenToDecimal(left), den: tokenToDecimal(right) };
}

export function mulFactor(value: Dec, factor: string): Dec {
  const { num, den } = splitFactor(factor);
  const scaled = value.mul(num);
  return den.eq(1) ? scaled : scaled.div(den);
}

export function divFactor(value: Dec, factor: string): Dec {
  const { num, den } = splitFactor(factor);
  const scaled = value.mul(den);
  return num.eq(1) ? scaled : scaled.div(num);
}
