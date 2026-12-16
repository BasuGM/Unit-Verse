import type { Category } from "../types";
import { u } from "../define";

export const power: Category = {
  id: "power",
  name: "Power",
  description: "Rate of energy transfer, with horsepower variants named separately.",
  icon: "power",
  group: "engineering",
  tags: ["engineering"],
  canonicalUnitId: "W",
  inputMode: "decimal",
  defaultInput: { unitId: "kW", value: "1" },
  presets: [
    { unitId: "W", value: "1" },
    { unitId: "kW", value: "1" },
    { unitId: "hp", value: "1" },
    { unitId: "ps", value: "1" },
  ],
  related: ["energy", "torque"],
  notes: [
    {
      title: "Three horsepowers",
      body: "Mechanical horsepower is exactly 550 foot-pounds per second (about 745.70 W). Metric horsepower, or PS, is exactly 75 × 9.80665 W. Electrical horsepower is defined as exactly 746 W.",
    },
  ],
  units: [
    u({ id: "mW", name: "Milliwatt", symbol: "mW", factor: "0.001", system: "metric", aliases: ["milliwatt"], sourceId: "si-brochure" }),
    u({ id: "W", name: "Watt", symbol: "W", factor: "1", system: "metric", aliases: ["watt"], common: true, sourceId: "si-brochure" }),
    u({ id: "kW", name: "Kilowatt", symbol: "kW", factor: "1000", system: "metric", aliases: ["kilowatt"], common: true, sourceId: "si-brochure" }),
    u({ id: "MW", name: "Megawatt", symbol: "MW", factor: "1e6", system: "metric", aliases: ["megawatt"], common: true, sourceId: "si-brochure" }),
    u({ id: "GW", name: "Gigawatt", symbol: "GW", factor: "1e9", system: "metric", aliases: ["gigawatt"], sourceId: "si-brochure" }),
    u({ id: "hp", name: "Horsepower (mechanical)", symbol: "hp", factor: "745.69987158227022", system: "imperial", aliases: ["horsepower", "mechanical horsepower", "bhp", "hp"], common: true, exactness: "defined", sourceId: "nist-sp811" }),
    u({ id: "ps", name: "Horsepower (metric)", symbol: "PS", factor: "735.49875", system: "metric", aliases: ["metric horsepower", "ps", "cv", "hp metric"], common: true, exactness: "defined", note: "Exactly 735.49875 W." }),
    u({ id: "hp-e", name: "Horsepower (electrical)", symbol: "hp (E)", factor: "746", system: "us", aliases: ["electrical horsepower"], exactness: "defined", note: "Exactly 746 W." }),
    u({ id: "btuh", name: "BTU per hour (IT)", symbol: "BTU/h", factor: "1055.05585262/3600", system: "imperial", aliases: ["btu/h", "btuh"], common: true, exactness: "defined" }),
    u({ id: "ftlbfs", name: "Foot-pound per second", symbol: "ft·lbf/s", factor: "1.3558179483314004", system: "imperial", aliases: ["foot pound per second"] }),
  ],
};
