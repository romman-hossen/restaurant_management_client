import Link from "next/link";
import { UtensilsCrossed } from "lucide-react";
import { t } from "@/lib/text";

// Category cards. Each one opens its food on the Food Items page.
export default function CategoryGrid({ categories }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {categories.map((category) => (
        <li key={category.id}>
          <Link
            href={`/items?category=${category.id}`}
            className="flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-card text-center shadow-sm transition-transform hover:-translate-y-1 motion-reduce:transition-none"
          >
            <span className="flex aspect-[3/2] w-full shrink-0 items-center justify-center overflow-hidden bg-sand/30">
              {category.imageUrl ? (
                // Links can point to any site, so next/image cannot be used
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={category.imageUrl}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover"
                />
              ) : (
                <UtensilsCrossed className="size-9 text-coral" />
              )}
            </span>
            <span className="space-y-1 p-3">
              <span className="block font-bold text-ink">{category.name}</span>
              {category.description && (
                <span className="line-clamp-2 text-sm text-ink/60">{category.description}</span>
              )}
              <span className="block text-xs font-medium text-coral">
                {category.itemCount} {category.itemCount === 1 ? t("item") : t("items")}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
