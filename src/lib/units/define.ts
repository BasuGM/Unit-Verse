import type { Exactness, Strategy, SystemId, Unit } from "./types";

type Spec = {
  id: string;
  name: string;
  symbol: string;
  factor?: string;
  offset?: string;
  reciprocal?: boolean;
  contextual?: boolean;
  base?: 2 | 8 | 10 | 16;
  system: SystemId;
  aliases?: string[];
  exactness?: Exactness;
  sourceId?: string;
  note?: string;
  common?: boolean;
};

export function u(spec: Spec): Unit {
  return {
    id: spec.id,
    name: spec.name,
    symbol: spec.symbol,
    aliases: spec.aliases ?? [],
    system: spec.system,
    strategy: strategyOf(spec),
    exactness: spec.exactness ?? "exact",
    sourceId: spec.sourceId,
    note: spec.note,
    common: spec.common,
  };
}

function strategyOf(spec: Spec): Strategy {
  if (spec.base) return { kind: "radix", base: spec.base };
  if (spec.offset !== undefined) return { kind: "affine", factor: spec.factor ?? "1", offset: spec.offset };
  if (spec.reciprocal) return { kind: "reciprocal", factor: spec.factor ?? "1" };
  if (spec.contextual) return { kind: "contextual", factor: spec.factor ?? "1", param: "basePx" };
  return { kind: "linear", factor: spec.factor ?? "1" };
}
