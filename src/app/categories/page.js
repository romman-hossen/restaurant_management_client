"use client";

import CategoryGrid from "@/components/CategoryGrid";
import ListState from "@/components/ListState";
import StatCards from "@/components/StatCards";
import { useList } from "@/lib/useList";
import { t } from "@/lib/text";

export default function CategoriesPage() {
  const { items, loading, error } = useList("/categories?status=active");
  const food = items.reduce((sum, category) => sum + category.itemCount, 0);
  const show = (value) => (loading || error ? undefined : value);

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-10">
      <div>
        <h1 className="text-2xl font-extrabold text-ink">{t("Food Categories")}</h1>
        <p className="mt-1 text-sm text-ink/60">{t("Open a category to see its food")}</p>
      </div>
      <StatCards
        cards={[
          { label: "Categories", value: show(items.length) },
          { label: "Food items", value: show(food) },
        ]}
      />
      <ListState
        loading={loading}
        error={error}
        empty={items.length === 0}
        emptyText="No categories yet."
      />
      <CategoryGrid categories={items} />
    </main>
  );
}
