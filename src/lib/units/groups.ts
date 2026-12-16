import type { GroupId, SystemId, TagId, Unit } from "./types";

export const GROUPS: { id: GroupId; label: string }[] = [
  { id: "everyday", label: "Everyday" },
  { id: "engineering", label: "Engineering & Science" },
  { id: "digital", label: "Digital & Computing" },
  { id: "practical", label: "Practical" },
];

export const FILTERS: { id: "all" | TagId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "everyday", label: "Everyday" },
  { id: "engineering", label: "Engineering" },
  { id: "scientific", label: "Scientific" },
  { id: "digital", label: "Digital" },
  { id: "practical", label: "Practical" },
  { id: "regional", label: "Regional" },
];

export const SYSTEM_LABELS: Record<SystemId, string> = {
  metric: "Metric",
  imperial: "Imperial",
  us: "US customary",
  scientific: "Scientific",
  regional: "Regional",
  binary: "Binary prefixes",
  decimal: "Decimal prefixes",
  bit: "Bits",
  other: "Other",
};

const AUTHORED: SystemId[] = ["metric", "decimal", "bit", "binary", "imperial", "us", "scientific", "regional", "other"];

export function orderSystems(systems: SystemId[], preference: "common" | "metric-first" | "imperial-first"): SystemId[] {
  const rank = new Map(AUTHORED.map((system, index) => [system, index]));
  return [...systems].sort((a, b) => {
    const bias = preference === "metric-first"
      ? Number(b === "metric" || b === "decimal") - Number(a === "metric" || a === "decimal")
      : preference === "imperial-first"
        ? Number(b === "imperial" || b === "us") - Number(a === "imperial" || a === "us")
        : 0;
    return bias || (rank.get(a) ?? 99) - (rank.get(b) ?? 99);
  });
}

export function orderUnits(units: Unit[]): Unit[] {
  return [...units.filter((unit) => unit.common), ...units.filter((unit) => !unit.common)];
}
