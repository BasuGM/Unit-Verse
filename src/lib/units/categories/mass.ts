import type { Category } from "../types";
import { u } from "../define";

export const mass: Category = {
  id: "mass",
  name: "Mass",
  description: "Mass in metric, avoirdupois, troy and regional trade units.",
  icon: "mass",
  group: "everyday",
  tags: ["everyday", "regional"],
  canonicalUnitId: "kg",
  inputMode: "decimal",
  domain: { minCanonical: "0", message: "Mass cannot be negative" },
  defaultInput: { unitId: "kg", value: "1" },
  presets: [
    { unitId: "g", value: "1" },
    { unitId: "kg", value: "1" },
    { unitId: "lb", value: "1" },
    { unitId: "t", value: "1" },
  ],
  compounds: [
    { id: "lb-oz", label: "Pounds and ounces", parts: ["lb", "oz"] },
    { id: "st-lb", label: "Stone and pounds", parts: ["st", "lb"] },
  ],
  related: ["density", "force", "cooking"],
  notes: [
    {
      title: "Weight on a scale",
      body: "Everyday “weight” in kilograms or pounds is a mass. Force units such as the newton and pound-force live in the Force converter.",
    },
    {
      title: "Tola",
      body: "The tola here is the traditional 180-grain tola (11.6638038 g). A jeweller’s round 10 g tola is a different convention and is not used.",
    },
  ],
  units: [
    u({ id: "ug", name: "Microgram", symbol: "µg", factor: "1e-9", system: "metric", aliases: ["microgram", "ug", "mcg"], common: true, sourceId: "si-brochure" }),
    u({ id: "mg", name: "Milligram", symbol: "mg", factor: "1e-6", system: "metric", aliases: ["milligram"], common: true, sourceId: "si-brochure" }),
    u({ id: "g", name: "Gram", symbol: "g", factor: "0.001", system: "metric", aliases: ["gram", "gramme"], common: true, sourceId: "si-brochure" }),
    u({ id: "kg", name: "Kilogram", symbol: "kg", factor: "1", system: "metric", aliases: ["kilogram"], common: true, sourceId: "si-brochure" }),
    u({ id: "t", name: "Tonne", symbol: "t", factor: "1000", system: "metric", aliases: ["metric ton", "tonne"], common: true, note: "Metric tonne, exactly 1 000 kg. Not the short or long ton.", sourceId: "si-brochure" }),
    u({ id: "q", name: "Quintal", symbol: "q", factor: "100", system: "regional", aliases: ["quintal", "metric quintal"], common: true, exactness: "regional", note: "Metric quintal of exactly 100 kg, the value used in Indian trade." }),
    u({ id: "ct", name: "Carat", symbol: "ct", factor: "0.0002", system: "scientific", aliases: ["carat", "metric carat"], note: "Metric carat, exactly 200 mg.", sourceId: "nist-sp811" }),
    u({ id: "gr", name: "Grain", symbol: "gr", factor: "0.00006479891", system: "imperial", aliases: ["grain"], sourceId: "nist-sp811" }),
    u({ id: "oz", name: "Ounce", symbol: "oz", factor: "0.028349523125", system: "imperial", aliases: ["ounce", "ounces"], common: true, note: "Avoirdupois ounce, exactly 1/16 pound.", sourceId: "nist-sp811" }),
    u({ id: "ozt", name: "Troy ounce", symbol: "oz t", factor: "0.0311034768", system: "scientific", aliases: ["troy ounce", "ounce troy"], note: "Exactly 480 grains. Used for precious metals, not groceries.", sourceId: "nist-sp811" }),
    u({ id: "lb", name: "Pound", symbol: "lb", factor: "0.45359237", system: "imperial", aliases: ["pound", "pounds", "lbs"], common: true, sourceId: "nist-sp811" }),
    u({ id: "st", name: "Stone", symbol: "st", factor: "6.35029318", system: "imperial", aliases: ["stone"], common: true, note: "Exactly 14 avoirdupois pounds.", sourceId: "nist-sp811" }),
    u({ id: "ton-us", name: "Short ton", symbol: "ton (US)", factor: "907.18474", system: "us", aliases: ["short ton", "us ton"], note: "Exactly 2 000 pounds." }),
    u({ id: "ton-uk", name: "Long ton", symbol: "ton (UK)", factor: "1016.0469088", system: "imperial", aliases: ["long ton", "uk ton"], note: "Exactly 2 240 pounds." }),
    u({ id: "tola", name: "Tola", symbol: "tola", factor: "0.0116638038", system: "regional", aliases: ["tola"], common: true, exactness: "regional", note: "180 grains, exactly 11.6638038 g." }),
  ],
};
