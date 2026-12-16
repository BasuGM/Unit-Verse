import type { Category } from "../types";
import { u } from "../define";

export const temperature: Category = {
  id: "temperature",
  name: "Temperature",
  description: "Absolute temperatures. Intervals are a different conversion.",
  icon: "temperature",
  group: "everyday",
  tags: ["everyday", "scientific"],
  canonicalUnitId: "K",
  inputMode: "text",
  domain: { minCanonical: "0", message: "Below absolute zero" },
  defaultInput: { unitId: "C", value: "20" },
  presets: [
    { unitId: "C", value: "0" },
    { unitId: "C", value: "25" },
    { unitId: "C", value: "100" },
    { unitId: "F", value: "32" },
  ],
  related: ["energy"],
  notes: [
    {
      title: "Offsets, not just scales",
      body: "Celsius, Fahrenheit, kelvin and Rankine do not share a zero. This converter maps absolute temperatures, so 0 °C is 32 °F, not 0 °F.",
    },
    {
      title: "Intervals",
      body: "A temperature difference of 1 °C equals a difference of 1 K or 1.8 °F. Interval conversion is not what these fields do.",
    },
  ],
  units: [
    u({ id: "C", name: "Celsius", symbol: "°C", factor: "1", offset: "273.15", system: "metric", aliases: ["celsius", "centigrade", "c"], common: true, sourceId: "si-brochure" }),
    u({ id: "F", name: "Fahrenheit", symbol: "°F", factor: "5/9", offset: "459.67", system: "us", aliases: ["fahrenheit", "f"], common: true, sourceId: "nist-sp811" }),
    u({ id: "K", name: "Kelvin", symbol: "K", factor: "1", offset: "0", system: "scientific", aliases: ["kelvin"], common: true, sourceId: "si-brochure" }),
    u({ id: "R", name: "Rankine", symbol: "°R", factor: "5/9", offset: "0", system: "scientific", aliases: ["rankine"], sourceId: "nist-sp811" }),
  ],
};
