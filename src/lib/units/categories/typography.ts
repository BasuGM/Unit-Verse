import type { Category } from "../types";
import { u } from "../define";

export const typography: Category = {
  id: "typography",
  name: "Typography",
  description: "CSS absolute units, plus rem and em against a base size you set.",
  icon: "typography",
  group: "practical",
  tags: ["practical", "digital"],
  canonicalUnitId: "px",
  inputMode: "decimal",
  domain: { minCanonical: "0", message: "A CSS length here cannot be negative" },
  context: { param: "basePx", label: "Base size", defaultValue: "16", unitLabel: "px" },
  defaultInput: { unitId: "px", value: "16" },
  presets: [
    { unitId: "px", value: "16" },
    { unitId: "pt", value: "12" },
    { unitId: "rem", value: "1" },
  ],
  related: ["length"],
  notes: [
    {
      title: "The CSS pixel",
      body: "Absolute CSS units use the reference pixel: 1 in = 96 px, 1 pt = 1/72 in. Physical devices do not always match that, so a CSS inch is not a ruler inch.",
    },
    {
      title: "rem and em",
      body: "Both are multiplied by the base size. In real CSS, em depends on the parent and rem depends on the root. Here they share the base you type, which is also stored in the link.",
    },
  ],
  units: [
    u({ id: "px", name: "Pixel", symbol: "px", factor: "1", system: "other", aliases: ["pixel", "pixels", "css pixel"], common: true }),
    u({ id: "pt", name: "Point", symbol: "pt", factor: "4/3", system: "other", aliases: ["point", "points"], common: true, note: "1 pt = 1/72 in = 4/3 px." }),
    u({ id: "pica", name: "Pica", symbol: "pc", factor: "16", system: "other", aliases: ["pica"], note: "1 pica = 12 pt = 16 px." }),
    u({ id: "in", name: "Inch", symbol: "in", factor: "96", system: "imperial", aliases: ["css inch"], common: true }),
    u({ id: "cm", name: "Centimetre", symbol: "cm", factor: "96/2.54", system: "metric", aliases: ["centimeter"], common: true }),
    u({ id: "mm", name: "Millimetre", symbol: "mm", factor: "96/25.4", system: "metric", aliases: ["millimeter"] }),
    u({ id: "Q", name: "Q", symbol: "Q", factor: "24/25.4", system: "metric", aliases: ["quarter millimetre"], note: "1 Q = 0.25 mm in CSS." }),
    u({ id: "rem", name: "Root em", symbol: "rem", factor: "1", contextual: true, system: "other", aliases: ["rem"], common: true }),
    u({ id: "em", name: "Em", symbol: "em", factor: "1", contextual: true, system: "other", aliases: ["em"], common: true, note: "Uses the same base size as rem in this converter." }),
  ],
};
