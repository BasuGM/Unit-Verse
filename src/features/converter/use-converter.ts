"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { compoundToCanonical, splitCompound } from "@/lib/conversion/compound";
import { convertAll, convertRadix, fromCanonical, type Conversion, type RadixConversion } from "@/lib/conversion/engine";
import { parseDecimalInput } from "@/lib/conversion/parse";
import type { Category, Compound } from "@/lib/units/types";
import { buildConverterQuery, buildShareUrl, stateFromSearch, type ConverterState } from "@/lib/url";
import { withBasePath } from "@/lib/base-path";
import { hydrateStores } from "@/stores/hydrate";
import { useLibrary } from "@/stores/library";

export function useConverter(category: Category, initial: ConverterState, search: string) {
  const [state, setState] = useState(initial);
  const dirty = useRef(false);
  const ownQuery = useRef(search);
  const urlTimer = useRef<number | null>(null);

  useEffect(() => {
    void hydrateStores().then(() => useLibrary.getState().touch(category.id));
  }, [category.id]);

  useEffect(() => {
    if (search === ownQuery.current) return;
    if (urlTimer.current !== null) {
      window.clearTimeout(urlTimer.current);
      urlTimer.current = null;
    }
    ownQuery.current = search;
    dirty.current = false;
    setState(stateFromSearch(category, new URLSearchParams(search)));
  }, [category, search]);

  useEffect(() => {
    if (!dirty.current) return;
    const query = buildConverterQuery(category, state);
    ownQuery.current = query;
    const next = `${withBasePath(`/convert/${category.id}/`)}${query ? `?${query}` : ""}`;
    urlTimer.current = window.setTimeout(() => {
      urlTimer.current = null;
      window.history.replaceState(null, "", next);
    }, 300);
    return () => {
      if (urlTimer.current !== null) {
        window.clearTimeout(urlTimer.current);
        urlTimer.current = null;
      }
    };
  }, [category, state]);

  const baseParsed = parseDecimalInput(state.basePx);
  const basePx = baseParsed.status === "ok" ? baseParsed.value : undefined;
  const context = useMemo(() => ({ basePx }), [basePx]);
  const radix = category.units.every((unit) => unit.strategy.kind === "radix");

  const decimal = useMemo<Conversion | null>(() => {
    if (radix) return null;
    const source = state.source;
    if (source.kind === "compound") {
      const compound = category.compounds?.find((item) => item.id === source.compoundId);
      if (!compound) return null;
      const summed = compoundToCanonical(category, compound, source.raws, context);
      if (summed.status !== "ok" || !summed.canonical) {
        const status = summed.status === "ok" ? "invalid" : summed.status;
        return {
          status,
          message: summed.message,
          units: Object.fromEntries(category.units.map((unit) => [unit.id, { status, message: summed.message ?? "" }])),
        };
      }
      const canonical = summed.canonical;
      return {
        status: "ok",
        canonical,
        units: Object.fromEntries(category.units.map((unit) => [unit.id, fromCanonical(unit, canonical, context)])),
      };
    }
    const unit = category.units.find((item) => item.id === source.unitId) ?? category.units[0];
    if (!unit) return null;
    return convertAll(category, unit, source.raw, context);
  }, [category, context, radix, state.source]);

  const integers = useMemo<RadixConversion | null>(() => {
    const source = state.source;
    if (!radix || source.kind !== "unit") return null;
    const unit = category.units.find((item) => item.id === source.unitId) ?? category.units[0];
    if (!unit) return null;
    return convertRadix(category, unit, source.raw);
  }, [category, radix, state.source]);

  function edit(next: ConverterState) {
    dirty.current = true;
    setState(next);
  }

  return {
    state,
    decimal,
    integers,
    radix,
    baseError: category.context && baseParsed.status !== "ok" ? (baseParsed.status === "invalid" ? baseParsed.message : "Enter a base size") : null,
    editUnit(unitId: string, raw: string) {
      edit({ ...state, source: { kind: "unit", unitId, raw } });
    },
    editCompound(compound: Compound, partId: string, raw: string, current: Record<string, string>) {
      edit({
        ...state,
        source: { kind: "compound", compoundId: compound.id, raws: { ...current, [partId]: raw } },
      });
    },
    editBase(raw: string) {
      edit({ ...state, basePx: raw });
    },
    applyPreset(unitId: string, value: string) {
      edit({ ...state, source: { kind: "unit", unitId, raw: value } });
    },
    reset() {
      edit({
        source: { kind: "unit", unitId: category.defaultInput.unitId, raw: category.defaultInput.value },
        basePx: category.context?.defaultValue ?? "16",
      });
    },
    shareUrl() {
      return buildShareUrl(window.location.origin, category, state);
    },
    split(compound: Compound) {
      if (!decimal?.canonical) return null;
      return splitCompound(category, compound, decimal.canonical, context);
    },
  };
}
