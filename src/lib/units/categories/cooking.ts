import type { Category } from "../types";
import { u } from "../define";

export const cooking: Category = {
  id: "cooking",
  name: "Cooking",
  description: "Volume measures for recipes. US, metric and imperial spoons are not the same.",
  icon: "cooking",
  group: "practical",
  tags: ["practical"],
  canonicalUnitId: "mL",
  inputMode: "decimal",
  domain: { minCanonical: "0", message: "A volume cannot be negative" },
  defaultInput: { unitId: "cup-us", value: "1" },
  presets: [
    { unitId: "tsp-us", value: "1" },
    { unitId: "tbsp-us", value: "1" },
    { unitId: "cup-us", value: "1" },
    { unitId: "cup-metric", value: "1" },
  ],
  related: ["volume", "mass"],
  notes: [
    {
      title: "Which cup",
      body: "The US customary cup is 8 US fluid ounces (236.5882365 mL). The US legal cup used on nutrition labels is exactly 240 mL. A metric cup is 250 mL. An imperial cup here is 10 imperial fluid ounces (284.130625 mL).",
    },
    {
      title: "Not a density conversion",
      body: "A cup of flour and a cup of water have different masses. This converter does not turn volume into weight.",
    },
  ],
  units: [
    u({ id: "mL", name: "Millilitre", symbol: "mL", factor: "1", system: "metric", aliases: ["milliliter", "ml"], common: true }),
    u({ id: "L", name: "Litre", symbol: "L", factor: "1000", system: "metric", aliases: ["liter", "litre"], common: true }),
    u({ id: "tsp-metric", name: "Teaspoon (metric)", symbol: "tsp metric", factor: "5", system: "metric", aliases: ["metric teaspoon"], common: true, note: "Exactly 5 mL." }),
    u({ id: "tbsp-metric", name: "Tablespoon (metric)", symbol: "tbsp metric", factor: "15", system: "metric", aliases: ["metric tablespoon"], common: true, note: "Exactly 15 mL." }),
    u({ id: "cup-metric", name: "Cup (metric)", symbol: "cup metric", factor: "250", system: "metric", aliases: ["metric cup"], common: true, note: "Exactly 250 mL." }),
    u({ id: "tbsp-au", name: "Tablespoon (Australian)", symbol: "tbsp AU", factor: "20", system: "regional", aliases: ["australian tablespoon"], exactness: "regional", note: "Exactly 20 mL." }),
    u({ id: "tsp-us", name: "Teaspoon (US)", symbol: "tsp US", factor: "4.92892159375", system: "us", aliases: ["teaspoon", "tsp"], common: true, note: "Exactly 1/768 US gallon." }),
    u({ id: "tbsp-us", name: "Tablespoon (US)", symbol: "tbsp US", factor: "14.78676478125", system: "us", aliases: ["tablespoon", "tbsp"], common: true, note: "Exactly 3 US teaspoons." }),
    u({ id: "floz-us", name: "Fluid ounce (US)", symbol: "fl oz US", factor: "29.5735295625", system: "us", aliases: ["fluid ounce"], common: true }),
    u({ id: "cup-us", name: "Cup (US customary)", symbol: "cup US", factor: "236.5882365", system: "us", aliases: ["cup", "us cup"], common: true, note: "8 US fluid ounces." }),
    u({ id: "cup-legal", name: "Cup (US legal)", symbol: "cup legal", factor: "240", system: "us", aliases: ["legal cup", "nutrition cup"], exactness: "defined", sourceId: "cfr-101-9", note: "Exactly 240 mL, the FDA nutrition-labelling cup." }),
    u({ id: "pt-us", name: "Pint (US)", symbol: "pt US", factor: "473.176473", system: "us", aliases: ["us pint"] }),
    u({ id: "qt-us", name: "Quart (US)", symbol: "qt US", factor: "946.352946", system: "us", aliases: ["us quart"] }),
    u({ id: "gal-us", name: "Gallon (US)", symbol: "gal US", factor: "3785.411784", system: "us", aliases: ["us gallon"] }),
    u({ id: "floz-imp", name: "Fluid ounce (imperial)", symbol: "fl oz imp", factor: "28.4130625", system: "imperial", aliases: ["imperial fluid ounce"], sourceId: "uk-wma-1985" }),
    u({ id: "cup-imp", name: "Cup (imperial)", symbol: "cup imp", factor: "284.130625", system: "imperial", aliases: ["imperial cup"], note: "10 imperial fluid ounces." }),
    u({ id: "pt-imp", name: "Pint (imperial)", symbol: "pt imp", factor: "568.26125", system: "imperial", aliases: ["imperial pint"], common: true, sourceId: "uk-wma-1985" }),
  ],
};
