import type { Unit } from "./types";

export function relation(unit: Unit, canonicalSymbol: string): string {
  const strategy = unit.strategy;
  if (strategy.kind === "linear") return `1 ${unit.symbol} = ${strategy.factor} ${canonicalSymbol}`;
  if (strategy.kind === "affine") return `${canonicalSymbol} = (${unit.symbol} + ${strategy.offset}) × ${strategy.factor}`;
  if (strategy.kind === "reciprocal") return `${canonicalSymbol} = ${strategy.factor} ÷ ${unit.symbol}`;
  if (strategy.kind === "contextual") return `${canonicalSymbol} = ${unit.symbol} × base × ${strategy.factor}`;
  return `Integer, base ${strategy.base}`;
}
