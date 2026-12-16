import { describe, expect, it } from "vitest";
import { categories, catalogCounts, getCategory } from "@/lib/units";
import { ICON_KEYS } from "@/lib/units/types";
import { PREFERENCES_STORAGE_KEY, LIBRARY_STORAGE_KEY } from "@/stores/keys";
import { dec, splitFactor } from "./decimal";
import { compoundToCanonical, splitCompound } from "./compound";
import { convertAll, convertRadix } from "./engine";
import { DEFAULT_FORMAT, formatDecimal, groupInteger } from "./format";
import { parseDecimalInput } from "./parse";
import { parseRadix } from "./radix";
import { searchCatalog } from "@/lib/search";
import { buildConverterQuery, buildShareUrl, stateFromSearch } from "@/lib/url";

const RESERVED = new Set(["value", "unit", "compound", "base"]);

function unitValue(categoryId: string, unitId: string, raw: string, basePx = "16") {
  const category = getCategory(categoryId);
  if (!category) throw new Error(categoryId);
  const unit = category.units.find((item) => item.id === unitId);
  if (!unit) throw new Error(unitId);
  return convertAll(category, unit, raw, { basePx: dec(basePx) });
}

describe("registry", () => {
  it("derives catalog counts from data", () => {
    const counts = catalogCounts();
    expect(counts.categories).toBe(categories.length);
    expect(counts.categories).toBe(33);
    expect(counts.units).toBeGreaterThan(200);
  });

  it("keeps ids, factors and links resolvable", () => {
    const ids = new Set<string>();
    for (const category of categories) {
      expect(ids.has(category.id)).toBe(false);
      ids.add(category.id);
      expect(ICON_KEYS).toContain(category.icon);
      expect(category.units.some((unit) => unit.id === category.canonicalUnitId)).toBe(true);
      expect(category.units.some((unit) => unit.id === category.defaultInput.unitId)).toBe(true);
      const unitIds = new Set<string>();
      for (const unit of category.units) {
        expect(unitIds.has(unit.id)).toBe(false);
        expect(RESERVED.has(unit.id)).toBe(false);
        unitIds.add(unit.id);
        if (unit.strategy.kind !== "radix") splitFactor(unit.strategy.kind === "affine" ? unit.strategy.factor : unit.strategy.kind === "contextual" ? unit.strategy.factor : unit.strategy.kind === "reciprocal" ? unit.strategy.factor : unit.strategy.factor);
      }
      for (const preset of category.presets) expect(unitIds.has(preset.unitId)).toBe(true);
      for (const compound of category.compounds ?? []) {
        expect(RESERVED.has(compound.id)).toBe(false);
        for (const part of compound.parts) expect(unitIds.has(part)).toBe(true);
      }
      for (const related of category.related) expect(getCategory(related)).toBeDefined();
    }
  });
});

describe("decimal parsing", () => {
  it("rejects ambiguous or malformed grouping instead of stripping separators", () => {
    expect(parseDecimalInput("1,234").status).toBe("invalid");
    expect(parseDecimalInput("1,23").status).toBe("invalid");
    expect(parseDecimalInput("1.234.567").status).toBe("invalid");
    expect(parseDecimalInput("1 23").status).toBe("invalid");
    expect(parseDecimalInput("1,234.56").status).toBe("ok");
    expect(parseDecimalInput("1.234,56").status).toBe("ok");
    expect(parseDecimalInput("1,234,567").status).toBe("ok");
    expect(parseDecimalInput("12,34,567").status).toBe("ok");
    expect(parseDecimalInput("1 234 567").status).toBe("ok");
    expect(parseDecimalInput("12 34 567").status).toBe("ok");
    expect(number("1,234.56")).toBe("1234.56");
    expect(number("1.234,56")).toBe("1234.56");
    expect(number("12,34,567")).toBe("1234567");
    expect(number("1_000")).toBe("1000");
    expect(number(".5")).toBe("0.5");
    expect(parseDecimalInput("").status).toBe("empty");
    expect(parseDecimalInput("-").status).toBe("incomplete");
    expect(parseDecimalInput("1e").status).toBe("incomplete");
    expect(parseDecimalInput("1e1001").status).toBe("out-of-range");
  });
});

describe("formatting", () => {
  it("groups Indian and international numbers without using a bare comma", () => {
    expect(groupInteger("1234567", "indian")).toBe("12\u202f34\u202f567");
    expect(groupInteger("1234567", "intl")).toBe("1\u202f234\u202f567");
    const shown = formatDecimal(dec("1234.5"), { ...DEFAULT_FORMAT, mode: "decimal", digits: 1, notation: "standard", trimZeros: false });
    expect(shown.text).toBe("1\u202f234.5");
    expect(formatDecimal(dec("0.0000001"), DEFAULT_FORMAT).text.includes("e")).toBe(true);
  });
});

describe("reference conversions", () => {
  it("round-trips every decimal unit through the canonical value", () => {
    for (const category of categories) {
      for (const unit of category.units) {
        if (unit.strategy.kind === "radix") continue;
        for (const sample of ["1", "123.456"]) {
          const result = convertAll(category, unit, sample, { basePx: dec(16) });
          if (result.status !== "ok" || !result.canonical) continue;
          const back = result.units[unit.id];
          expect(back?.status, `${category.id}:${unit.id}`).toBe("ok");
          if (back?.status === "ok") {
            expect(back.value.minus(sample).abs().lt("1e-24"), `${category.id}:${unit.id}`).toBe(true);
          }
        }
      }
    }
  });

  it("matches known values", () => {
    expect(eq(unitValue("length", "in", "1"), "cm", "2.54")).toBe(true);
    expect(eq(unitValue("length", "mi", "1"), "km", "1.609344")).toBe(true);
    expect(eq(unitValue("mass", "lb", "1"), "g", "453.59237")).toBe(true);
    expect(eq(unitValue("temperature", "C", "-40"), "F", "-40")).toBe(true);
    expect(eq(unitValue("temperature", "K", "0"), "C", "-273.15")).toBe(true);
    expect(unitValue("temperature", "K", "-1").status).toBe("out-of-range");
    expect(eq(unitValue("fuel-economy", "l100", "10"), "kml", "10")).toBe(true);
    expect(close(unitValue("fuel-economy", "l100", "10"), "mpg-us", "23.521458333")).toBe(true);
    expect(unitValue("fuel-economy", "l100", "0").status).toBe("undefined");
    expect(eq(unitValue("digital-storage", "GiB", "1"), "B", "1073741824")).toBe(true);
    expect(close(unitValue("digital-storage", "GB", "1"), "GiB", "0.9313225746")).toBe(true);
    expect(eq(unitValue("data-transfer", "MBps", "1"), "Mbps", "8")).toBe(true);
    expect(eq(unitValue("volume", "gal-us", "1"), "L", "3.785411784")).toBe(true);
    expect(eq(unitValue("volume", "gal-imp", "1"), "L", "4.54609")).toBe(true);
    expect(close(unitValue("power", "hp", "1"), "W", "745.6998715823")).toBe(true);
    expect(eq(unitValue("power", "ps", "1"), "W", "735.49875")).toBe(true);
    expect(eq(unitValue("pressure", "atm", "1"), "Pa", "101325")).toBe(true);
    expect(eq(unitValue("pressure", "atm", "1"), "Torr", "760")).toBe(true);
    expect(eq(unitValue("typography", "rem", "1", "16"), "px", "16")).toBe(true);
  });

  it("keeps compound input on the same canonical value", () => {
    const length = getCategory("length");
    if (!length?.compounds) throw new Error("length");
    const compound = length.compounds[0]!;
    const summed = compoundToCanonical(length, compound, { ft: "5", in: "10" });
    expect(summed.status).toBe("ok");
    expect(summed.canonical?.eq("1.778")).toBe(true);
    const parts = splitCompound(length, compound, dec("1.778"));
    expect(parts[0]?.eq(5)).toBe(true);
    expect(parts[1]?.eq(10)).toBe(true);
  });
});

describe("radix", () => {
  it("converts integers exactly and rejects bad digits", () => {
    const numbers = getCategory("number-systems");
    if (!numbers) throw new Error("numbers");
    const hex = numbers.units.find((unit) => unit.id === "hex");
    const decUnit = numbers.units.find((unit) => unit.id === "dec");
    const bin = numbers.units.find((unit) => unit.id === "bin");
    if (!hex || !decUnit || !bin) throw new Error("units");
    const ff = convertRadix(numbers, hex, "FF");
    expect(ff.texts.dec?.replace(/\s/g, "")).toBe("255");
    expect(ff.texts.bin?.replace(/\s/g, "")).toBe("11111111");
    const huge = (BigInt(2) ** BigInt(200)).toString(2);
    const round = convertRadix(numbers, bin, huge);
    expect(round.texts.dec?.replace(/\s/g, "")).toBe((BigInt(2) ** BigInt(200)).toString(10));
    expect(parseRadix("0b102", 2).status).toBe("invalid");
    expect(parseRadix("1.5", 10).status).toBe("invalid");
  });
});

describe("search and links", () => {
  it("routes symbols and spelling variants to the right category", () => {
    expect(searchCatalog("kg").hits[0]?.categoryId).toBe("mass");
    expect(searchCatalog("psi").hits[0]?.categoryId).toBe("pressure");
    expect(searchCatalog("Mbps").hits[0]?.categoryId).toBe("data-transfer");
    expect(searchCatalog("acre").hits[0]?.categoryId).toBe("area");
    expect(searchCatalog("hp").hits[0]?.unitId).toBe("hp");
    expect(searchCatalog("light year").hits[0]?.categoryId).toBe("astronomical-distance");
    expect(searchCatalog("metre").hits.some((hit) => hit.categoryId === "length")).toBe(true);
    expect(searchCatalog("MB").hits[0]?.unitId).toBe("MB");
    expect(searchCatalog("Mb").hits[0]?.unitId).toBe("Mbit");
    const folded = searchCatalog("mb").hits.map((hit) => hit.unitId);
    expect(folded).toContain("MB");
    expect(folded).toContain("Mbit");
  });

  it("encodes compound parts and contextual parameters from state", () => {
    const length = getCategory("length");
    const type = getCategory("typography");
    if (!length || !type) throw new Error("missing");
    const compoundQuery = buildConverterQuery(length, {
      source: { kind: "compound", compoundId: "ft-in", raws: { ft: "5", in: "10" } },
      basePx: "16",
    });
    const compoundParams = new URLSearchParams(compoundQuery);
    expect(compoundParams.get("compound")).toBe("ft-in");
    expect(compoundParams.get("ft")).toBe("5");
    expect(compoundParams.get("in")).toBe("10");
    expect(stateFromSearch(length, compoundParams).source).toEqual({
      kind: "compound",
      compoundId: "ft-in",
      raws: { ft: "5", in: "10" },
    });

    const typeQuery = buildConverterQuery(type, {
      source: { kind: "unit", unitId: "rem", raw: "1.5" },
      basePx: "18",
    });
    expect(new URLSearchParams(typeQuery).get("base")).toBe("18");
    expect(buildShareUrl("https://example.com", type, {
      source: { kind: "unit", unitId: "rem", raw: "1.5" },
      basePx: "18",
    })).toBe("https://example.com/convert/typography/?unit=rem&value=1.5&base=18");
    expect(stateFromSearch(length, new URLSearchParams("unit=nope&value=1")).source.kind).toBe("unit");
    expect(stateFromSearch(length, new URLSearchParams("unit=nope&value=1")).source).toMatchObject({
      unitId: length.defaultInput.unitId,
    });
  });
});

describe("persistence keys", () => {
  it("uses separate storage keys", () => {
    expect(PREFERENCES_STORAGE_KEY).not.toBe(LIBRARY_STORAGE_KEY);
    expect(PREFERENCES_STORAGE_KEY.startsWith("unitverse:preferences:")).toBe(true);
    expect(LIBRARY_STORAGE_KEY.startsWith("unitverse:library:")).toBe(true);
  });
});

function number(raw: string): string {
  const parsed = parseDecimalInput(raw);
  if (parsed.status !== "ok") throw new Error(raw);
  return parsed.value.toFixed();
}

function eq(result: ReturnType<typeof unitValue>, unitId: string, expected: string): boolean {
  const value = result.units[unitId];
  return value?.status === "ok" && value.value.eq(expected);
}

function close(result: ReturnType<typeof unitValue>, unitId: string, expected: string): boolean {
  const value = result.units[unitId];
  return value?.status === "ok" && value.value.minus(expected).abs().lt("1e-9");
}
