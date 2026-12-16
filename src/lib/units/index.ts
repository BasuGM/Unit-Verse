import { acceleration, angle, density, force, frequency, fuel, torque } from "./categories/mechanics";
import { area } from "./categories/area";
import { cooking } from "./categories/cooking";
import { storage, transfer } from "./categories/digital";
import { capacitance, current, resistance, voltage } from "./categories/electrical";
import { energy } from "./categories/energy";
import { length } from "./categories/length";
import { mass } from "./categories/mass";
import { numbers } from "./categories/numbers";
import { power } from "./categories/power";
import { pressure } from "./categories/pressure";
import { astronomical, dynamicViscosity, flow, illuminance, kinematicViscosity, magnetic, radioactivity } from "./categories/science";
import { speed } from "./categories/speed";
import { temperature } from "./categories/temperature";
import { time } from "./categories/time";
import { typography } from "./categories/typography";
import { volume } from "./categories/volume";
import type { Category } from "./types";

export const categories: Category[] = [
  length,
  mass,
  temperature,
  area,
  volume,
  speed,
  time,
  energy,
  power,
  pressure,
  force,
  angle,
  frequency,
  torque,
  density,
  acceleration,
  current,
  voltage,
  resistance,
  capacitance,
  flow,
  dynamicViscosity,
  kinematicViscosity,
  magnetic,
  radioactivity,
  illuminance,
  astronomical,
  storage,
  transfer,
  numbers,
  fuel,
  cooking,
  typography,
];

const byId = new Map(categories.map((category) => [category.id, category]));

export function getCategory(id: string): Category | undefined {
  return byId.get(id);
}

export function catalogCounts(): { categories: number; units: number } {
  return {
    categories: categories.length,
    units: categories.reduce((total, category) => total + category.units.length, 0),
  };
}

export function categorySymbols(category: Category, limit = 4): string {
  const common = category.units.filter((unit) => unit.common);
  const source = common.length > 0 ? common : category.units;
  return source.slice(0, limit).map((unit) => unit.symbol).join(" · ");
}

export type { Category, Unit } from "./types";
