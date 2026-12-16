import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryCard } from "@/components/directory/category-card";
import { PageContainer } from "@/components/page-container";
import { ExactnessBadge } from "@/components/ui/badge";
import { ConverterWorkspace } from "@/features/converter/converter-workspace";
import { ConverterFromUrl } from "@/features/converter/converter-from-url";
import { categories, getCategory } from "@/lib/units";
import { relation } from "@/lib/units/describe";
import { defaultConverterState } from "@/lib/url";

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category: id } = await params;
  const category = getCategory(id);
  if (!category) return { title: "Not found" };
  return { title: category.name, description: category.description };
}

export default async function ConverterPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: id } = await params;
  const category = getCategory(id);
  if (!category) notFound();
  const canonical = category.units.find((unit) => unit.id === category.canonicalUnitId);
  const related = category.related.map((item) => getCategory(item)).filter((item) => item !== undefined);

  return (
    <main id="content">
      <PageContainer className="py-6 lg:py-8">
        <Suspense fallback={<ConverterWorkspace category={category} initial={defaultConverterState(category)} />}>
          <ConverterFromUrl category={category} />
        </Suspense>

        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-title-2">Definitions</h2>
            <ul className="mt-4 divide-y divide-border rounded-md border border-border bg-surface-1">
              {category.units.map((unit) => (
                <li key={unit.id} className="flex items-baseline justify-between gap-4 px-3 py-2.5">
                  <span className="min-w-0">
                    <span className="block truncate text-[14px] text-text-primary">{unit.name}</span>
                    <span className="font-mono text-[12px] tracking-normal text-text-tertiary">
                      {relation(unit, canonical?.symbol ?? "")}
                    </span>
                  </span>
                  <ExactnessBadge value={unit.exactness} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-title-2">Notes</h2>
            <div className="mt-4 space-y-4">
              {category.notes.map((note) => (
                <article key={note.title}>
                  <h3 className="text-[15px] font-medium text-text-primary">{note.title}</h3>
                  <p className="mt-1 text-[14px] leading-6 text-text-secondary">{note.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {related.length > 0 ? (
          <section className="mt-12">
            <h2 className="text-title-2">Related</h2>
            <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(min(100%,228px),1fr))] gap-3">
              {related.map((item) => <CategoryCard key={item.id} category={item} />)}
            </div>
          </section>
        ) : null}
      </PageContainer>
    </main>
  );
}
