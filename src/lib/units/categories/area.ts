import type { Category } from "../types";
import { u } from "../define";

export const area: Category = {
  id: "area",
  name: "Area",
  description: "Surface area, including labelled Indian land units.",
  icon: "area",
  group: "everyday",
  tags: ["everyday", "regional"],
  canonicalUnitId: "m2",
  inputMode: "decimal",
  domain: { minCanonical: "0", message: "Area cannot be negative" },
  defaultInput: { unitId: "m2", value: "1" },
  presets: [
    { unitId: "m2", value: "1" },
    { unitId: "ha", value: "1" },
    { unitId: "acre", value: "1" },
    { unitId: "ft2", value: "100" },
  ],
  related: ["length", "volume"],
  notes: [
    {
      title: "Acre fractions",
      body: "The cent (1/100 acre), guntha (1/40 acre), marla (1/160 acre) and kanal (1/8 acre) are exact fractions of the international acre. Names and local practice still vary, so the region is part of the unit name.",
    },
    {
      title: "Ground and bigha",
      body: "A Tamil Nadu ground is 5.5 cent in the state survey table, about 2 396 square feet, not the rounded 2 400 sometimes quoted. Bigha has no national value. Only the Uttar Pradesh pucca bigha (27 000 sq ft) and the West Bengal bigha (14 400 sq ft) are listed, as separate units.",
    },
  ],
  units: [
    u({ id: "mm2", name: "Square millimetre", symbol: "mm²", factor: "1e-6", system: "metric", aliases: ["square millimeter", "sq mm"], sourceId: "si-brochure" }),
    u({ id: "cm2", name: "Square centimetre", symbol: "cm²", factor: "0.0001", system: "metric", aliases: ["square centimeter", "sq cm"], common: true, sourceId: "si-brochure" }),
    u({ id: "m2", name: "Square metre", symbol: "m²", factor: "1", system: "metric", aliases: ["square meter", "sq m"], common: true, sourceId: "si-brochure" }),
    u({ id: "are", name: "Are", symbol: "a", factor: "100", system: "metric", aliases: ["are"], sourceId: "nist-sp811" }),
    u({ id: "ha", name: "Hectare", symbol: "ha", factor: "10000", system: "metric", aliases: ["hectare"], common: true, sourceId: "si-brochure" }),
    u({ id: "km2", name: "Square kilometre", symbol: "km²", factor: "1e6", system: "metric", aliases: ["square kilometer", "sq km"], common: true, sourceId: "si-brochure" }),
    u({ id: "in2", name: "Square inch", symbol: "in²", factor: "0.00064516", system: "imperial", aliases: ["square inch", "sq in"], common: true, sourceId: "nist-sp811" }),
    u({ id: "ft2", name: "Square foot", symbol: "ft²", factor: "0.09290304", system: "imperial", aliases: ["square foot", "sq ft"], common: true, sourceId: "nist-sp811" }),
    u({ id: "yd2", name: "Square yard", symbol: "yd²", factor: "0.83612736", system: "imperial", aliases: ["square yard", "sq yd", "gaj"], common: true, sourceId: "nist-sp811" }),
    u({ id: "acre", name: "Acre", symbol: "acre", factor: "4046.8564224", system: "imperial", aliases: ["acre", "acres"], common: true, note: "International acre, exactly 43 560 square feet.", sourceId: "nist-sp811" }),
    u({ id: "mi2", name: "Square mile", symbol: "mi²", factor: "2589988.110336", system: "imperial", aliases: ["square mile", "sq mi"], sourceId: "nist-sp811" }),
    u({ id: "cent", name: "Cent", symbol: "cent", factor: "40.468564224", system: "regional", aliases: ["cent"], common: true, exactness: "regional", note: "South Indian cent: exactly 1/100 of an international acre (435.6 sq ft)." }),
    u({ id: "guntha", name: "Guntha", symbol: "guntha", factor: "101.17141056", system: "regional", aliases: ["guntha", "gunta"], common: true, exactness: "regional", note: "Exactly 1/40 acre, or 1 089 square feet. Used in Maharashtra, Karnataka and nearby states." }),
    u({ id: "ground", name: "Ground (Tamil Nadu)", symbol: "ground", factor: "222.577103232", system: "regional", aliases: ["ground"], exactness: "regional", sourceId: "tn-survey", note: "5.5 cent, from the Tamil Nadu survey table. Often loosely called 2 400 sq ft." }),
    u({ id: "marla", name: "Marla (Punjab)", symbol: "marla", factor: "25.29285264", system: "regional", aliases: ["marla"], exactness: "regional", note: "Exactly 1/160 acre (272.25 sq ft), the Punjab, Haryana and neighbouring revenue marla." }),
    u({ id: "kanal", name: "Kanal (Punjab)", symbol: "kanal", factor: "505.8570528", system: "regional", aliases: ["kanal"], exactness: "regional", note: "Exactly 20 of those marlas, or 1/8 acre." }),
    u({ id: "bigha-up", name: "Bigha (Uttar Pradesh)", symbol: "bigha UP", factor: "2508.38208", system: "regional", aliases: ["bigha up", "pucca bigha"], exactness: "regional", note: "Conventional pucca bigha of 27 000 square feet. Other states use a different bigha." }),
    u({ id: "bigha-wb", name: "Bigha (West Bengal)", symbol: "bigha WB", factor: "1337.803776", system: "regional", aliases: ["bigha wb", "bengal bigha"], exactness: "regional", note: "Conventional West Bengal bigha of 14 400 square feet. Not interchangeable with the Uttar Pradesh bigha." }),
  ],
};
