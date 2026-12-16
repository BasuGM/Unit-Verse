import type { Category } from "../types";
import { u } from "../define";

export const pressure: Category = {
  id: "pressure",
  name: "Pressure",
  description: "Force per area. Torr and conventional millimetres of mercury differ.",
  icon: "pressure",
  group: "engineering",
  tags: ["engineering"],
  canonicalUnitId: "Pa",
  inputMode: "decimal",
  defaultInput: { unitId: "bar", value: "1" },
  presets: [
    { unitId: "Pa", value: "1" },
    { unitId: "bar", value: "1" },
    { unitId: "psi", value: "1" },
    { unitId: "atm", value: "1" },
  ],
  related: ["force"],
  notes: [
    {
      title: "Torr is not exactly a millimetre of mercury",
      body: "The torr is exactly 1/760 of a standard atmosphere. The conventional millimetre of mercury is exactly 133.322387415 Pa, from mercury at 13 595.1 kg/m³ and standard gravity. They differ by about one part in seven million.",
    },
  ],
  units: [
    u({ id: "Pa", name: "Pascal", symbol: "Pa", factor: "1", system: "metric", aliases: ["pascal"], common: true, sourceId: "si-brochure" }),
    u({ id: "hPa", name: "Hectopascal", symbol: "hPa", factor: "100", system: "metric", aliases: ["hectopascal"], common: true, sourceId: "si-brochure" }),
    u({ id: "kPa", name: "Kilopascal", symbol: "kPa", factor: "1000", system: "metric", aliases: ["kilopascal"], common: true, sourceId: "si-brochure" }),
    u({ id: "MPa", name: "Megapascal", symbol: "MPa", factor: "1e6", system: "metric", aliases: ["megapascal"], common: true, sourceId: "si-brochure" }),
    u({ id: "bar", name: "Bar", symbol: "bar", factor: "100000", system: "metric", aliases: ["bar"], common: true, sourceId: "nist-sp811" }),
    u({ id: "mbar", name: "Millibar", symbol: "mbar", factor: "100", system: "metric", aliases: ["millibar"], common: true, sourceId: "nist-sp811" }),
    u({ id: "psi", name: "Pound per square inch", symbol: "psi", factor: "4.4482216152605/0.00064516", system: "us", aliases: ["psi", "lbf/in2"], common: true, sourceId: "nist-sp811" }),
    u({ id: "ksi", name: "Kilopound per square inch", symbol: "ksi", factor: "4448.2216152605/0.00064516", system: "us", aliases: ["ksi"] }),
    u({ id: "atm", name: "Standard atmosphere", symbol: "atm", factor: "101325", system: "scientific", aliases: ["atmosphere"], common: true, sourceId: "nist-sp811" }),
    u({ id: "at", name: "Technical atmosphere", symbol: "at", factor: "98066.5", system: "scientific", aliases: ["technical atmosphere", "kgf/cm2"], exactness: "defined", note: "Exactly one kilogram-force per square centimetre." }),
    u({ id: "Torr", name: "Torr", symbol: "Torr", factor: "101325/760", system: "scientific", aliases: ["torr"], common: true, sourceId: "nist-sp811" }),
    u({ id: "mmHg", name: "Millimetre of mercury", symbol: "mmHg", factor: "133.322387415", system: "scientific", aliases: ["mmhg", "millimeter of mercury"], common: true, exactness: "defined", note: "Conventional mmHg, not the torr.", sourceId: "nist-sp811" }),
    u({ id: "inHg", name: "Inch of mercury", symbol: "inHg", factor: "3386.388640341", system: "us", aliases: ["inhg", "inch of mercury"], exactness: "defined", note: "Conventional inch of mercury: 25.4 × 133.322387415 Pa.", sourceId: "nist-sp811" }),
  ],
};
