import type { Category } from "../types";
import { u } from "../define";

export const time: Category = {
  id: "time",
  name: "Time",
  description: "Exact durations, plus labelled calendar averages.",
  icon: "time",
  group: "everyday",
  tags: ["everyday"],
  canonicalUnitId: "s",
  inputMode: "decimal",
  domain: { minCanonical: "0", message: "Duration cannot be negative" },
  defaultInput: { unitId: "min", value: "1" },
  presets: [
    { unitId: "s", value: "1" },
    { unitId: "min", value: "1" },
    { unitId: "h", value: "1" },
    { unitId: "d", value: "1" },
  ],
  compounds: [{ id: "hms", label: "Hours, minutes, seconds", parts: ["h", "min", "s"] }],
  related: ["frequency", "speed"],
  notes: [
    {
      title: "Calendar averages",
      body: "Months and years in the Calendar averages group use the mean Gregorian year of 365.2425 days. A particular month or year on a calendar is not that long. The Julian year of exactly 365.25 days is listed separately because the light-year uses it.",
    },
  ],
  units: [
    u({ id: "ns", name: "Nanosecond", symbol: "ns", factor: "1e-9", system: "metric", aliases: ["nanosecond"], common: true, sourceId: "si-brochure" }),
    u({ id: "us", name: "Microsecond", symbol: "µs", factor: "1e-6", system: "metric", aliases: ["microsecond", "us"], common: true, sourceId: "si-brochure" }),
    u({ id: "ms", name: "Millisecond", symbol: "ms", factor: "0.001", system: "metric", aliases: ["millisecond"], common: true, sourceId: "si-brochure" }),
    u({ id: "s", name: "Second", symbol: "s", factor: "1", system: "metric", aliases: ["second", "sec"], common: true, sourceId: "si-brochure" }),
    u({ id: "min", name: "Minute", symbol: "min", factor: "60", system: "metric", aliases: ["minute", "minutes"], common: true, sourceId: "si-brochure" }),
    u({ id: "h", name: "Hour", symbol: "h", factor: "3600", system: "metric", aliases: ["hour", "hours", "hr"], common: true, sourceId: "si-brochure" }),
    u({ id: "d", name: "Day", symbol: "d", factor: "86400", system: "metric", aliases: ["day", "days"], common: true, note: "Exactly 86 400 seconds. Leap seconds are ignored.", sourceId: "si-brochure" }),
    u({ id: "wk", name: "Week", symbol: "wk", factor: "604800", system: "metric", aliases: ["week", "weeks"], common: true }),
    u({ id: "fortnight", name: "Fortnight", symbol: "fn", factor: "1209600", system: "imperial", aliases: ["fortnight"], note: "Exactly 14 days." }),
    u({ id: "mo", name: "Month (average)", symbol: "mo avg", factor: "2629746", system: "scientific", aliases: ["month", "average month"], exactness: "approximate", note: "Mean Gregorian month: 365.2425 / 12 days." }),
    u({ id: "yr", name: "Year (Gregorian average)", symbol: "yr avg", factor: "31556952", system: "scientific", aliases: ["year", "gregorian year"], exactness: "approximate", note: "Mean Gregorian year, 365.2425 days. Not a specific calendar year." }),
    u({ id: "jyr", name: "Julian year", symbol: "a", factor: "31557600", system: "scientific", aliases: ["julian year"], exactness: "defined", note: "Exactly 365.25 days. Used to define the light-year." }),
    u({ id: "decade", name: "Decade (average)", symbol: "decade", factor: "315569520", system: "scientific", aliases: ["decade"], exactness: "approximate", note: "Ten mean Gregorian years." }),
    u({ id: "century", name: "Century (average)", symbol: "century", factor: "3155695200", system: "scientific", aliases: ["century"], exactness: "approximate", note: "One hundred mean Gregorian years." }),
  ],
};
