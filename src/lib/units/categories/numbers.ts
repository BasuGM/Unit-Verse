import type { Category } from "../types";
import { u } from "../define";

export const numbers: Category = {
  id: "number-systems",
  name: "Number systems",
  description: "Exact integer conversion between binary, octal, decimal and hexadecimal.",
  icon: "numbers",
  group: "digital",
  tags: ["digital"],
  canonicalUnitId: "dec",
  inputMode: "text",
  defaultInput: { unitId: "dec", value: "255" },
  presets: [
    { unitId: "dec", value: "255" },
    { unitId: "hex", value: "FF" },
    { unitId: "bin", value: "1010" },
  ],
  related: ["digital-storage"],
  notes: [
    {
      title: "Integers only",
      body: "Values are converted with arbitrary-precision integers, not floating point, up to 256 bits. Fractions are rejected. Optional 0b, 0o and 0x prefixes must match the field you are typing in.",
    },
  ],
  units: [
    u({ id: "bin", name: "Binary", symbol: "bin", base: 2, system: "other", aliases: ["binary", "base 2"], common: true }),
    u({ id: "oct", name: "Octal", symbol: "oct", base: 8, system: "other", aliases: ["octal", "base 8"], common: true }),
    u({ id: "dec", name: "Decimal", symbol: "dec", base: 10, system: "other", aliases: ["decimal", "base 10"], common: true }),
    u({ id: "hex", name: "Hexadecimal", symbol: "hex", base: 16, system: "other", aliases: ["hexadecimal", "hex", "base 16"], common: true }),
  ],
};
