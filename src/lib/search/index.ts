import { categories, getCategory } from "@/lib/units";
import type { Unit } from "@/lib/units/types";
import { editDistanceAtMostOne, fold } from "./normalize";

export type SearchHit = {
  key: string;
  categoryId: string;
  unitId?: string;
  title: string;
  subtitle: string;
  score: number;
  value?: string;
};

export type SearchResult = {
  hits: SearchHit[];
  disambiguate: boolean;
};

const VALUE_QUERY = /^([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)[\s]*([^\d].*)$/;

export function searchCatalog(query: string, limit = 12): SearchResult {
  const trimmed = query.trim();
  if (!trimmed) return { hits: [], disambiguate: false };

  const valued = VALUE_QUERY.exec(trimmed);
  const value = valued?.[1];
  const text = (valued?.[2] ?? trimmed).trim();
  const folded = fold(text);
  const hits: SearchHit[] = [];

  for (const category of categories) {
    const categoryScore = scoreText(text, folded, [category.name], []);
    if (categoryScore > 0 && !value) {
      hits.push({
        key: category.id,
        categoryId: category.id,
        title: category.name,
        subtitle: "Category",
        score: categoryScore,
      });
    }
    for (const unit of category.units) {
      const score = scoreUnit(text, folded, unit);
      if (score <= 0) continue;
      hits.push({
        key: `${category.id}:${unit.id}`,
        categoryId: category.id,
        unitId: unit.id,
        title: unit.name,
        subtitle: `${unit.symbol} · ${category.name}`,
        score,
        value,
      });
    }
  }

  hits.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  const top = hits.slice(0, limit);
  const symbols = new Set(top.filter((hit) => hit.score >= 60 && hit.unitId).map((hit) => fold(hit.subtitle.split(" · ")[0] ?? "")));
  return { hits: top, disambiguate: symbols.size > 1 && folded.length > 0 && top.filter((hit) => hit.score >= 60).length > 1 };
}

export function hitHref(hit: SearchHit): string {
  const path = `/convert/${hit.categoryId}/`;
  if (!hit.unitId) return path;
  const params = new URLSearchParams();
  const category = getCategory(hit.categoryId);
  params.set("unit", hit.unitId);
  params.set("value", hit.value ?? (category?.defaultInput.unitId === hit.unitId ? category.defaultInput.value : "1"));
  return `${path}?${params.toString()}`;
}

function scoreUnit(raw: string, folded: string, unit: Unit): number {
  let best = 0;
  if (unit.symbol === raw) best = 100;
  if (unit.aliases.some((alias) => alias === raw)) best = Math.max(best, 90);
  if (fold(unit.symbol) === folded) best = Math.max(best, 60);
  const names = [unit.name, ...unit.aliases];
  if (names.some((name) => fold(name) === folded)) best = Math.max(best, 55);
  if (names.some((name) => fold(name).startsWith(folded)) || fold(unit.symbol).startsWith(folded)) best = Math.max(best, 40);
  if (folded.length >= 2 && names.some((name) => fold(name).includes(folded))) best = Math.max(best, 25);
  if (folded.length >= 4 && names.some((name) => editDistanceAtMostOne(folded, fold(name)))) best = Math.max(best, 10);
  return best;
}

function scoreText(raw: string, folded: string, names: string[], symbols: string[]): number {
  if (names.some((name) => fold(name) === folded) || symbols.includes(raw)) return 75;
  if (names.some((name) => fold(name).startsWith(folded))) return 45;
  if (folded.length >= 3 && names.some((name) => fold(name).includes(folded))) return 20;
  return 0;
}
