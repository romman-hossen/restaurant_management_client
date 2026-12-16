"use client";

import { useCategories } from "@/lib/useCategories";

export default function Home() {
  const { categories, loading, error } = useCategories();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-extrabold text-ink">Browse by category</h1>

      {loading && <p className="mt-6 text-sm text-ink/60">Loading...</p>}
      {error && <p className="mt-6 text-sm font-medium text-coral">{error}</p>}
      {!loading && !error && categories.length === 0 && (
        <p className="mt-6 text-sm text-ink/60">No categories yet.</p>
      )}

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <li
            key={category.id}
            className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm"
          >
            <h2 className="text-lg font-bold text-ink">{category.name}</h2>
            {category.description && (
              <p className="mt-1 text-sm text-ink/70">{category.description}</p>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
