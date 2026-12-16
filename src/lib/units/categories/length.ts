import type { Category } from "../types";
import { u } from "../define";

export const length: Category = {
  id: "length",
  name: "Length",
  description: "Distance across metric, imperial and nautical units.",
  icon: "length",
  group: "everyday",
  tags: ["everyday", "engineering"],
  canonicalUnitId: "m",
  inputMode: "decimal",
  defaultInput: { unitId: "m", value: "1" },
  presets: [
    { unitId: "m", value: "1" },
    { unitId: "m", value: "10" },
    { unitId: "ft", value: "1" },
    { unitId: "mi", value: "1" },
  ],
  compounds: [{ id: "ft-in", label: "Feet and inches", parts: ["ft", "in"] }],
  related: ["area", "speed", "astronomical-distance"],
  notes: [
    {
      title: "Exact international units",
      body: "The inch, foot, yard and mile follow the 1959 international yard and pound: 1 in = 25.4 mm exactly. The nautical mile is exactly 1 852 m.",
    },
  ],
  units: [
    u({ id: "nm", name: "Nanometre", symbol: "nm", factor: "1e-9", system: "metric", aliases: ["nanometer"], common: true, sourceId: "si-brochure" }),
    u({ id: "um", name: "Micrometre", symbol: "µm", factor: "1e-6", system: "metric", aliases: ["micrometer", "um", "micron"], common: true, sourceId: "si-brochure" }),
    u({ id: "mm", name: "Millimetre", symbol: "mm", factor: "0.001", system: "metric", aliases: ["millimeter"], common: true, sourceId: "si-brochure" }),
    u({ id: "cm", name: "Centimetre", symbol: "cm", factor: "0.01", system: "metric", aliases: ["centimeter"], common: true, sourceId: "si-brochure" }),
    u({ id: "dm", name: "Decimetre", symbol: "dm", factor: "0.1", system: "metric", aliases: ["decimeter"], sourceId: "si-brochure" }),
    u({ id: "m", name: "Metre", symbol: "m", factor: "1", system: "metric", aliases: ["meter"], common: true, sourceId: "si-brochure" }),
    u({ id: "km", name: "Kilometre", symbol: "km", factor: "1000", system: "metric", aliases: ["kilometer"], common: true, sourceId: "si-brochure" }),
    u({ id: "angstrom", name: "Ångström", symbol: "Å", factor: "1e-10", system: "scientific", aliases: ["angstrom"], sourceId: "nist-sp811" }),
    u({ id: "mil", name: "Mil", symbol: "mil", factor: "0.0000254", system: "us", aliases: ["thou"], note: "One thousandth of an inch." }),
    u({ id: "in", name: "Inch", symbol: "in", factor: "0.0254", system: "imperial", aliases: ["inch", "inches"], common: true, sourceId: "nist-sp811" }),
    u({ id: "ft", name: "Foot", symbol: "ft", factor: "0.3048", system: "imperial", aliases: ["foot", "feet"], common: true, sourceId: "nist-sp811" }),
    u({ id: "yd", name: "Yard", symbol: "yd", factor: "0.9144", system: "imperial", aliases: ["yard"], common: true, sourceId: "nist-sp811" }),
    u({ id: "fathom", name: "Fathom", symbol: "fathom", factor: "1.8288", system: "imperial", aliases: ["fathoms"], note: "Exactly 6 feet." }),
    u({ id: "furlong", name: "Furlong", symbol: "furlong", factor: "201.168", system: "imperial", aliases: ["furlongs"], note: "Exactly 660 feet." }),
    u({ id: "mi", name: "Mile", symbol: "mi", factor: "1609.344", system: "imperial", aliases: ["mile", "miles"], common: true, sourceId: "nist-sp811" }),
    u({ id: "nmi", name: "Nautical mile", symbol: "nmi", factor: "1852", system: "scientific", aliases: ["nautical mile", "nmile"], common: true, sourceId: "nist-sp811" }),
  ],
};
