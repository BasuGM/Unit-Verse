"use client";

import Link from "next/link";
import { CategoryCard } from "@/components/directory/category-card";
import { PageContainer } from "@/components/page-container";
import { getCategory } from "@/lib/units";
import { useLibrary } from "@/stores/library";

export default function FavouritesPage() {
  const favorites = useLibrary((state) => state.favorites);
  const categories = favorites.map((id) => getCategory(id)).filter((category) => category !== undefined);

  return (
    <main id="content">
      <PageContainer className="py-8">
        <h1 className="text-page-title">Favourites</h1>
        <p className="mt-2 text-[15px] text-text-secondary">Pinned categories open their converters.</p>
        {categories.length === 0 ? (
          <p className="mt-8 text-[14px] text-text-secondary">
            Nothing is pinned yet.{" "}
            <Link href="/" className="text-accent-hover hover:text-text-primary">Browse measurements</Link>
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(min(100%,228px),1fr))] gap-3">
            {categories.map((category) => <CategoryCard key={category.id} category={category} />)}
          </div>
        )}
      </PageContainer>
    </main>
  );
}
