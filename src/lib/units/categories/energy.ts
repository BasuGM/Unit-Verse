import type { Category } from "../types";
import { u } from "../define";

export const energy: Category = {
  id: "energy",
  name: "Energy",
  description: "Work and heat. Torque is a different quantity.",
  icon: "energy",
  group: "engineering",
  tags: ["engineering", "scientific"],
  canonicalUnitId: "J",
  inputMode: "decimal",
  defaultInput: { unitId: "kWh", value: "1" },
  presets: [
    { unitId: "J", value: "1" },
    { unitId: "kcal", value: "1" },
    { unitId: "kWh", value: "1" },
    { unitId: "BTU", value: "1" },
  ],
  related: ["power", "temperature", "torque"],
  notes: [
    {
      title: "Which calorie, which BTU",
      body: "The thermochemical calorie is exactly 4.184 J, and the food calorie is 1 000 of those. The International Table calorie is exactly 4.1868 J. The BTU here is the International Table BTU. The US gas therm is exactly 105 480 400 J, which is not 100 000 IT BTU.",
    },
    {
      title: "Not torque",
      body: "A newton-metre of energy and a newton-metre of torque share a dimension but are not used interchangeably. Torque has its own converter.",
    },
  ],
  units: [
    u({ id: "J", name: "Joule", symbol: "J", factor: "1", system: "metric", aliases: ["joule"], common: true, sourceId: "si-brochure" }),
    u({ id: "kJ", name: "Kilojoule", symbol: "kJ", factor: "1000", system: "metric", aliases: ["kilojoule"], common: true, sourceId: "si-brochure" }),
    u({ id: "MJ", name: "Megajoule", symbol: "MJ", factor: "1e6", system: "metric", aliases: ["megajoule"], common: true, sourceId: "si-brochure" }),
    u({ id: "GJ", name: "Gigajoule", symbol: "GJ", factor: "1e9", system: "metric", aliases: ["gigajoule"], sourceId: "si-brochure" }),
    u({ id: "Wh", name: "Watt-hour", symbol: "Wh", factor: "3600", system: "metric", aliases: ["watt hour"], common: true, sourceId: "si-brochure" }),
    u({ id: "kWh", name: "Kilowatt-hour", symbol: "kWh", factor: "3600000", system: "metric", aliases: ["kilowatt hour"], common: true, sourceId: "si-brochure" }),
    u({ id: "MWh", name: "Megawatt-hour", symbol: "MWh", factor: "3600000000", system: "metric", aliases: ["megawatt hour"], sourceId: "si-brochure" }),
    u({ id: "cal", name: "Calorie (thermochemical)", symbol: "cal", factor: "4.184", system: "scientific", aliases: ["calorie", "thermochemical calorie"], common: true, exactness: "defined", sourceId: "nist-sp1038" }),
    u({ id: "kcal", name: "Kilocalorie", symbol: "kcal", factor: "4184", system: "scientific", aliases: ["kilocalorie", "food calorie", "Cal"], common: true, exactness: "defined", note: "Food calorie, exactly 1 000 thermochemical calories.", sourceId: "nist-sp1038" }),
    u({ id: "cal-it", name: "Calorie (IT)", symbol: "cal IT", factor: "4.1868", system: "scientific", aliases: ["it calorie"], exactness: "defined", sourceId: "nist-sp811" }),
    u({ id: "BTU", name: "British thermal unit (IT)", symbol: "BTU", factor: "1055.05585262", system: "imperial", aliases: ["btu", "british thermal unit"], common: true, exactness: "defined", sourceId: "nist-sp811" }),
    u({ id: "therm", name: "Therm (US)", symbol: "therm", factor: "105480400", system: "us", aliases: ["us therm", "therm"], exactness: "defined", note: "US legal therm, exactly 105 480 400 J.", sourceId: "nist-sp1038" }),
    u({ id: "eV", name: "Electronvolt", symbol: "eV", factor: "1.602176634e-19", system: "scientific", aliases: ["electronvolt", "ev"], common: true, sourceId: "si-brochure" }),
    u({ id: "erg", name: "Erg", symbol: "erg", factor: "1e-7", system: "scientific", aliases: ["erg"], sourceId: "nist-sp811" }),
    u({ id: "ftlbf", name: "Foot-pound", symbol: "ft·lbf", factor: "1.3558179483314004", system: "imperial", aliases: ["foot pound", "ft lbf"], note: "Energy of one pound-force acting through one foot. Standard gravity is the conventional 9.80665 m/s².", sourceId: "nist-sp811" }),
  ],
};
