import type { Category } from "../types";
import { u } from "../define";

const nonNegative = { minCanonical: "0", message: "This quantity cannot be negative here" };

export const current: Category = {
  id: "current",
  name: "Electric current",
  description: "Ampere and its decimal multiples.",
  icon: "current",
  group: "engineering",
  tags: ["engineering"],
  canonicalUnitId: "A",
  inputMode: "decimal",
  defaultInput: { unitId: "A", value: "1" },
  presets: [{ unitId: "mA", value: "1" }, { unitId: "A", value: "1" }, { unitId: "A", value: "10" }],
  related: ["voltage", "resistance"],
  notes: [{ title: "Direction", body: "Current can be negative when a direction is chosen. The sign is preserved." }],
  units: [
    u({ id: "uA", name: "Microampere", symbol: "µA", factor: "1e-6", system: "metric", aliases: ["microampere", "ua"], common: true, sourceId: "si-brochure" }),
    u({ id: "mA", name: "Milliampere", symbol: "mA", factor: "0.001", system: "metric", aliases: ["milliampere"], common: true, sourceId: "si-brochure" }),
    u({ id: "A", name: "Ampere", symbol: "A", factor: "1", system: "metric", aliases: ["ampere", "amp"], common: true, sourceId: "si-brochure" }),
    u({ id: "kA", name: "Kiloampere", symbol: "kA", factor: "1000", system: "metric", aliases: ["kiloampere"], sourceId: "si-brochure" }),
  ],
};

export const voltage: Category = {
  id: "voltage",
  name: "Voltage",
  description: "Electric potential difference.",
  icon: "voltage",
  group: "engineering",
  tags: ["engineering"],
  canonicalUnitId: "V",
  inputMode: "decimal",
  defaultInput: { unitId: "V", value: "1" },
  presets: [{ unitId: "mV", value: "1" }, { unitId: "V", value: "5" }, { unitId: "V", value: "230" }, { unitId: "kV", value: "1" }],
  related: ["current", "resistance"],
  notes: [{ title: "Sign", body: "A negative voltage is a polarity, not an error." }],
  units: [
    u({ id: "mV", name: "Millivolt", symbol: "mV", factor: "0.001", system: "metric", aliases: ["millivolt"], common: true, sourceId: "si-brochure" }),
    u({ id: "V", name: "Volt", symbol: "V", factor: "1", system: "metric", aliases: ["volt"], common: true, sourceId: "si-brochure" }),
    u({ id: "kV", name: "Kilovolt", symbol: "kV", factor: "1000", system: "metric", aliases: ["kilovolt"], common: true, sourceId: "si-brochure" }),
    u({ id: "MV", name: "Megavolt", symbol: "MV", factor: "1e6", system: "metric", aliases: ["megavolt"], sourceId: "si-brochure" }),
  ],
};

export const resistance: Category = {
  id: "resistance",
  name: "Electrical resistance",
  description: "Ohm and its decimal multiples.",
  icon: "resistance",
  group: "engineering",
  tags: ["engineering"],
  canonicalUnitId: "ohm",
  inputMode: "decimal",
  defaultInput: { unitId: "ohm", value: "1" },
  presets: [{ unitId: "ohm", value: "1" }, { unitId: "kohm", value: "1" }, { unitId: "Mohm", value: "1" }],
  related: ["current", "voltage", "capacitance"],
  notes: [{ title: "Symbol", body: "The ohm symbol is Ω. Negative resistance is allowed; it is a real circuit behaviour, not a typo." }],
  units: [
    u({ id: "mohm", name: "Milliohm", symbol: "mΩ", factor: "0.001", system: "metric", aliases: ["milliohm"], sourceId: "si-brochure" }),
    u({ id: "ohm", name: "Ohm", symbol: "Ω", factor: "1", system: "metric", aliases: ["ohm", "omega"], common: true, sourceId: "si-brochure" }),
    u({ id: "kohm", name: "Kilohm", symbol: "kΩ", factor: "1000", system: "metric", aliases: ["kilohm", "kohm"], common: true, sourceId: "si-brochure" }),
    u({ id: "Mohm", name: "Megohm", symbol: "MΩ", factor: "1e6", system: "metric", aliases: ["megohm"], common: true, sourceId: "si-brochure" }),
    u({ id: "Gohm", name: "Gigohm", symbol: "GΩ", factor: "1e9", system: "metric", aliases: ["gigohm"], sourceId: "si-brochure" }),
  ],
};

export const capacitance: Category = {
  id: "capacitance",
  name: "Capacitance",
  description: "Farad and the small multiples used on components.",
  icon: "capacitance",
  group: "engineering",
  tags: ["engineering"],
  canonicalUnitId: "F",
  inputMode: "decimal",
  domain: nonNegative,
  defaultInput: { unitId: "uF", value: "1" },
  presets: [{ unitId: "uF", value: "1" }, { unitId: "nF", value: "100" }, { unitId: "pF", value: "10" }],
  related: ["resistance"],
  notes: [],
  units: [
    u({ id: "pF", name: "Picofarad", symbol: "pF", factor: "1e-12", system: "metric", aliases: ["picofarad"], common: true, sourceId: "si-brochure" }),
    u({ id: "nF", name: "Nanofarad", symbol: "nF", factor: "1e-9", system: "metric", aliases: ["nanofarad"], common: true, sourceId: "si-brochure" }),
    u({ id: "uF", name: "Microfarad", symbol: "µF", factor: "1e-6", system: "metric", aliases: ["microfarad", "uf"], common: true, sourceId: "si-brochure" }),
    u({ id: "mF", name: "Millifarad", symbol: "mF", factor: "0.001", system: "metric", aliases: ["millifarad"], sourceId: "si-brochure" }),
    u({ id: "F", name: "Farad", symbol: "F", factor: "1", system: "metric", aliases: ["farad"], common: true, sourceId: "si-brochure" }),
  ],
};
