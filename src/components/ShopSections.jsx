"use client";

import Link from "next/link";
import CategoryGrid from "@/components/CategoryGrid";
import ItemGrid from "@/components/ItemGrid";
import ListState from "@/components/ListState";
import { Button } from "@/components/ui/button";
import { useList } from "@/lib/useList";
import { t } from "@/lib/text";

// The two parts that Home and Menu have in common
export function FoodCategories({ limit }) {
  const { items, loading, error } = useList("/categories?status=active");

  return (
    <section className="space-y-5">
      <div className="text-center">
        <h2 className="text-2xl font-extrabold text-ink">{t("Food Categories")}</h2>
        <p className="mt-1 text-sm text-ink/60">{t("Choose your favourite category")}</p>
      </div>
      <ListState
        loading={loading}
        error={error}
        empty={items.length === 0}
        emptyText="No categories yet."
      />
      <CategoryGrid categories={limit ? items.slice(0, limit) : items} />
    </section>
  );
}

export function PopularItems({ limit }) {
  const { items, loading, error } = useList(`/menu?scope=shop&sort=popular&limit=${limit}`);

  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-ink">{t("Popular Food Items")}</h2>
          <p className="mt-1 text-sm text-ink/60">{t("What our guests order the most")}</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/items">{t("View all")}</Link>
        </Button>
      </div>
      <ListState
        loading={loading}
        error={error}
        empty={items.length === 0}
        emptyText="No items yet."
      />
      <ItemGrid items={items} shop />
    </section>
  );
}
