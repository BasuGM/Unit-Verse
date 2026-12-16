"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PageContainer } from "@/components/page-container";
import { ExactnessBadge } from "@/components/ui/badge";
import { Field } from "@/components/ui/field";
import { categories } from "@/lib/units";
import { relation } from "@/lib/units/describe";
import { sources } from "@/lib/units/sources";
import { fold } from "@/lib/search/normalize";

const prefixes = [
  ["quetta", "Q", "10³⁰"],
  ["ronna", "R", "10²⁷"],
  ["yotta", "Y", "10²⁴"],
  ["zetta", "Z", "10²¹"],
  ["exa", "E", "10¹⁸"],
  ["peta", "P", "10¹⁵"],
  ["tera", "T", "10¹²"],
  ["giga", "G", "10⁹"],
  ["mega", "M", "10⁶"],
  ["kilo", "k", "10³"],
  ["hecto", "h", "10²"],
  ["deca", "da", "10¹"],
  ["deci", "d", "10⁻¹"],
  ["centi", "c", "10⁻²"],
  ["milli", "m", "10⁻³"],
  ["micro", "µ", "10⁻⁶"],
  ["nano", "n", "10⁻⁹"],
  ["pico", "p", "10⁻¹²"],
];

export default function ReferencePage() {
  const [query, setQuery] = useState("");
  const folded = fold(query);
  const visible = useMemo(
    () => categories.filter((category) => !folded || fold(category.name).includes(folded) || category.units.some((unit) => fold(`${unit.name} ${unit.symbol}`).includes(folded))),
    [folded],
  );

  return (
    <main id="content">
      <PageContainer className="py-8">
        <h1 className="text-page-title">Reference</h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-6 text-text-secondary">
          Factors are applied from each unit to a single canonical unit, then back out. Rounded figures on screen are not fed back into the calculation.
        </p>
        <label className="mt-6 block max-w-sm">
          <span className="sr-only">Filter reference</span>
          <Field value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter units" />
        </label>

        <section className="mt-10">
          <h2 className="text-title-2">Metric prefixes</h2>
          <div className="mt-4 overflow-x-auto rounded-md border border-border">
            <table className="w-full min-w-[28rem] text-left text-[13px]">
              <thead className="bg-surface-1 text-text-tertiary">
                <tr>
                  <th className="px-3 py-2 font-medium">Name</th>
                  <th className="px-3 py-2 font-medium">Symbol</th>
                  <th className="px-3 py-2 font-medium">Factor</th>
                </tr>
              </thead>
              <tbody>
                {prefixes.map(([name, symbol, factor]) => (
                  <tr key={name} className="border-t border-border">
                    <td className="px-3 py-2">{name}</td>
                    <td className="px-3 py-2 font-mono tracking-normal">{symbol}</td>
                    <td className="px-3 py-2 font-mono tracking-normal">{factor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-text-tertiary">
            Binary prefixes (Ki, Mi, Gi) are powers of 1 024 and are not in this table. Sources include{" "}
            {Object.values(sources).map((source, index) => (
              <span key={source.href}>
                {index > 0 ? ", " : ""}
                <a href={source.href} className="text-accent-hover hover:text-text-primary">{source.title}</a>
              </span>
            ))}
            .
          </p>
        </section>

        <div className="mt-10 space-y-8">
          {visible.map((category) => {
            const canonical = category.units.find((unit) => unit.id === category.canonicalUnitId);
            return (
              <section key={category.id}>
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-title-2">{category.name}</h2>
                  <Link href={`/convert/${category.id}/`} className="text-[13px] font-medium text-accent-hover hover:text-text-primary">
                    Open converter
                  </Link>
                </div>
                <ul className="mt-3 divide-y divide-border rounded-md border border-border bg-surface-1">
                  {category.units.map((unit) => (
                    <li key={unit.id} className="grid gap-1 px-3 py-2.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                      <span className="min-w-0">
                        <span className="text-[14px] text-text-primary">{unit.name}</span>
                        <span className="ml-2 font-mono text-[12px] tracking-normal text-text-tertiary">{unit.symbol}</span>
                        <span className="mt-0.5 block truncate font-mono text-[12px] tracking-normal text-text-tertiary">
                          {relation(unit, canonical?.symbol ?? "")}
                        </span>
                      </span>
                      <ExactnessBadge value={unit.exactness} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </PageContainer>
    </main>
  );
}
