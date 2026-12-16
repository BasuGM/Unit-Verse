import type { Category } from "../types";
import { u } from "../define";

export const volume: Category = {
  id: "volume",
  name: "Volume",
  description: "Cubic measure, litres, and US and imperial liquid units kept apart.",
  icon: "volume",
  group: "everyday",
  tags: ["everyday"],
  canonicalUnitId: "m3",
  inputMode: "decimal",
  domain: { minCanonical: "0", message: "Volume cannot be negative" },
  defaultInput: { unitId: "L", value: "1" },
  presets: [
    { unitId: "mL", value: "250" },
    { unitId: "L", value: "1" },
    { unitId: "gal-us", value: "1" },
    { unitId: "gal-imp", value: "1" },
  ],
  related: ["cooking", "area", "fuel-economy"],
  notes: [
    {
      title: "Two gallons",
      body: "A US gallon is exactly 231 cubic inches (3.785411784 L). An imperial gallon is exactly 4.54609 L. Pints, quarts and fluid ounces follow the gallon they belong to.",
    },
  ],
  units: [
    u({ id: "uL", name: "Microlitre", symbol: "µL", factor: "1e-9", system: "metric", aliases: ["microliter", "ul"], sourceId: "si-brochure" }),
    u({ id: "mL", name: "Millilitre", symbol: "mL", factor: "1e-6", system: "metric", aliases: ["milliliter", "ml", "cc", "cubic centimeter"], common: true, sourceId: "si-brochure" }),
    u({ id: "cL", name: "Centilitre", symbol: "cL", factor: "1e-5", system: "metric", aliases: ["centiliter"], sourceId: "si-brochure" }),
    u({ id: "dL", name: "Decilitre", symbol: "dL", factor: "0.0001", system: "metric", aliases: ["deciliter"], sourceId: "si-brochure" }),
    u({ id: "L", name: "Litre", symbol: "L", factor: "0.001", system: "metric", aliases: ["liter", "litre"], common: true, sourceId: "si-brochure" }),
    u({ id: "m3", name: "Cubic metre", symbol: "m³", factor: "1", system: "metric", aliases: ["cubic meter"], common: true, sourceId: "si-brochure" }),
    u({ id: "in3", name: "Cubic inch", symbol: "in³", factor: "0.000016387064", system: "us", aliases: ["cubic inch"], sourceId: "nist-sp811" }),
    u({ id: "ft3", name: "Cubic foot", symbol: "ft³", factor: "0.028316846592", system: "imperial", aliases: ["cubic foot"], common: true, sourceId: "nist-sp811" }),
    u({ id: "yd3", name: "Cubic yard", symbol: "yd³", factor: "0.764554857984", system: "imperial", aliases: ["cubic yard"], sourceId: "nist-sp811" }),
    u({ id: "floz-us", name: "Fluid ounce (US)", symbol: "fl oz US", factor: "0.0000295735295625", system: "us", aliases: ["us fluid ounce", "fl oz"], common: true }),
    u({ id: "pt-us", name: "Pint (US)", symbol: "pt US", factor: "0.000473176473", system: "us", aliases: ["us pint"], common: true }),
    u({ id: "qt-us", name: "Quart (US)", symbol: "qt US", factor: "0.000946352946", system: "us", aliases: ["us quart"], common: true }),
    u({ id: "gal-us", name: "Gallon (US)", symbol: "gal US", factor: "0.003785411784", system: "us", aliases: ["us gallon", "gallon"], common: true, sourceId: "nist-sp811" }),
    u({ id: "bbl", name: "Barrel (oil, US)", symbol: "bbl", factor: "0.158987294928", system: "us", aliases: ["oil barrel", "barrel"], note: "Exactly 42 US gallons. Not a dry barrel." }),
    u({ id: "floz-imp", name: "Fluid ounce (imperial)", symbol: "fl oz imp", factor: "0.0000284130625", system: "imperial", aliases: ["imperial fluid ounce", "uk fl oz"], sourceId: "uk-wma-1985" }),
    u({ id: "pt-imp", name: "Pint (imperial)", symbol: "pt imp", factor: "0.00056826125", system: "imperial", aliases: ["imperial pint", "uk pint"], common: true, sourceId: "uk-wma-1985" }),
    u({ id: "qt-imp", name: "Quart (imperial)", symbol: "qt imp", factor: "0.0011365225", system: "imperial", aliases: ["imperial quart"], sourceId: "uk-wma-1985" }),
    u({ id: "gal-imp", name: "Gallon (imperial)", symbol: "gal imp", factor: "0.00454609", system: "imperial", aliases: ["imperial gallon", "uk gallon"], common: true, sourceId: "uk-wma-1985" }),
  ],
};
