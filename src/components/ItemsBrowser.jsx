"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import ItemGrid from "@/components/ItemGrid";
import ListState from "@/components/ListState";
import SearchBox from "@/components/SearchBox";
import { useList } from "@/lib/useList";
import { matches } from "@/lib/useTable";
import { t } from "@/lib/text";

// All food, with a search box and one button per category. The chosen category
// is in the address (?category=...), so a link can open it directly.
export default function ItemsBrowser() {
  const router = useRouter();
  const selected = useSearchParams().get("category");
  const menu = useList("/menu?scope=shop");
  const categories = useList("/categories?status=active");
  const [search, setSearch] = useState("");

  const current = categories.items.find((category) => category.id === selected);
  const visible = menu.items.filter(
    (item) =>
      (!current || item.category === current.name) &&
      matches(search, item.name, item.category, item.description),
  );

  const chips = [
    { id: null, name: t("All") },
    ...categories.items.filter((category) => category.itemCount > 0),
  ];

  return (
    <>
      <SearchBox value={search} onChange={setSearch} label="Search food" />

      <div className="flex gap-2 overflow-x-auto pb-1">
        {chips.map(({ id, name }) => {
          const active = id === (current?.id ?? null);

          return (
            <button
              key={id ?? "all"}
              type="button"
              aria-pressed={active}
              onClick={() =>
                router.replace(id ? `/items?category=${id}` : "/items", { scroll: false })
              }
              className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "border-coral bg-coral text-primary-foreground"
                  : "border-ink/15 bg-card text-ink hover:bg-sand/40"
              }`}
            >
              {name}
            </button>
          );
        })}
      </div>

      <ListState
        loading={menu.loading}
        error={menu.error}
        empty={visible.length === 0}
        emptyText={menu.items.length === 0 ? t("No items yet.") : t("No food matches your search.")}
      />
      <ItemGrid items={visible} shop />
    </>
  );
}
