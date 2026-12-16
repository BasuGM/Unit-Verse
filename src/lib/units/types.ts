export type SystemId =
  | "metric"
  | "imperial"
  | "us"
  | "scientific"
  | "regional"
  | "binary"
  | "decimal"
  | "bit"
  | "other";

export type GroupId = "everyday" | "engineering" | "digital" | "practical";
export type TagId = "everyday" | "engineering" | "scientific" | "digital" | "practical" | "regional";
export type Exactness = "exact" | "defined" | "approximate" | "regional";
export type InputMode = "decimal" | "text";

export type Strategy =
  | { kind: "linear"; factor: string }
  | { kind: "affine"; factor: string; offset: string }
  | { kind: "reciprocal"; factor: string }
  | { kind: "contextual"; factor: string; param: "basePx" }
  | { kind: "radix"; base: 2 | 8 | 10 | 16 };

export type Unit = {
  id: string;
  name: string;
  symbol: string;
  aliases: string[];
  system: SystemId;
  strategy: Strategy;
  exactness: Exactness;
  sourceId?: string;
  note?: string;
  common?: boolean;
};

export type Compound = {
  id: string;
  label: string;
  /** Unit ids, most significant first. */
  parts: string[];
};

export type Note = { title: string; body: string };

export type Category = {
  id: string;
  name: string;
  description: string;
  icon: IconKey;
  group: GroupId;
  tags: TagId[];
  canonicalUnitId: string;
  units: Unit[];
  defaultInput: { unitId: string; value: string };
  presets: { unitId: string; value: string }[];
  compounds?: Compound[];
  domain?: { minCanonical?: string; message?: string };
  inputMode: InputMode;
  context?: { param: "basePx"; label: string; defaultValue: string; unitLabel: string };
  related: string[];
  notes: Note[];
};

export const ICON_KEYS = [
  "length",
  "mass",
  "temperature",
  "area",
  "volume",
  "speed",
  "time",
  "storage",
  "transfer",
  "energy",
  "power",
  "pressure",
  "force",
  "angle",
  "frequency",
  "fuel",
  "torque",
  "density",
  "acceleration",
  "typography",
  "cooking",
  "numbers",
  "current",
  "voltage",
  "resistance",
  "capacitance",
  "flow",
  "viscosity",
  "viscosityKin",
  "magnetic",
  "radiation",
  "light",
  "orbit",
] as const;

export type IconKey = (typeof ICON_KEYS)[number];
