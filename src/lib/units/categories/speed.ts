import type { Category } from "../types";
import { u } from "../define";

export const speed: Category = {
  id: "speed",
  name: "Speed",
  description: "Linear speed. Mach is omitted because it depends on the air.",
  icon: "speed",
  group: "everyday",
  tags: ["everyday", "engineering"],
  canonicalUnitId: "mps",
  inputMode: "decimal",
  defaultInput: { unitId: "kmh", value: "100" },
  presets: [
    { unitId: "mps", value: "1" },
    { unitId: "kmh", value: "100" },
    { unitId: "mph", value: "60" },
    { unitId: "knot", value: "1" },
  ],
  related: ["length", "acceleration", "time"],
  notes: [
    {
      title: "Knot and the speed of light",
      body: "One knot is one nautical mile per hour, exactly 1 852/3 600 m/s. The speed of light in vacuum is exactly 299 792 458 m/s.",
    },
  ],
  units: [
    u({ id: "mps", name: "Metre per second", symbol: "m/s", factor: "1", system: "metric", aliases: ["meter per second", "mps"], common: true, sourceId: "si-brochure" }),
    u({ id: "kmh", name: "Kilometre per hour", symbol: "km/h", factor: "1/3.6", system: "metric", aliases: ["kilometer per hour", "kph", "kmh"], common: true, sourceId: "si-brochure" }),
    u({ id: "mph", name: "Mile per hour", symbol: "mph", factor: "0.44704", system: "imperial", aliases: ["mile per hour", "mph"], common: true, sourceId: "nist-sp811" }),
    u({ id: "fts", name: "Foot per second", symbol: "ft/s", factor: "0.3048", system: "imperial", aliases: ["foot per second", "fps"], common: true, sourceId: "nist-sp811" }),
    u({ id: "knot", name: "Knot", symbol: "kn", factor: "1852/3600", system: "scientific", aliases: ["knot", "knots", "kt"], common: true, sourceId: "nist-sp811" }),
    u({ id: "c", name: "Speed of light", symbol: "c", factor: "299792458", system: "scientific", aliases: ["speed of light", "lightspeed"], sourceId: "si-brochure" }),
  ],
};
