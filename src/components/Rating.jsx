"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { putData } from "@/lib/api";
import { useAction } from "@/lib/useAction";
import { t } from "@/lib/text";

// "★ 4.8 (12)" on a food card. Nothing is shown until somebody rated it.
export function Rating({ rating, count }) {
  if (!count) return null;

  return (
    <p className="flex items-center gap-1 text-xs font-semibold text-ink">
      <Star aria-hidden className="size-3.5 fill-coral text-coral" />
      <span className="sr-only">{t("Rated")}</span> {rating.toFixed(1)}
      <span className="font-normal text-ink/60">({count})</span>
    </p>
  );
}

function StarButtons({ item, onSaved }) {
  const { busy, error, run } = useAction();
  const stars = item.myStars ?? 0;

  const rate = (value) =>
    run(async () => {
      await putData(`/menu/${item.itemId}/rating`, { stars: value });
      await onSaved();
    });

  return (
    <li>
      <div className="flex items-center justify-between gap-3">
        <span className="min-w-0 truncate">{item.name}</span>
        <span className="flex">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              disabled={busy}
              aria-label={t("Give {0} {1} of 5 stars", item.name, value)}
              aria-pressed={value === stars}
              onClick={() => rate(value)}
              className="p-1 disabled:opacity-60"
            >
              <Star
                className={`size-5 ${value <= stars ? "fill-coral text-coral" : "text-ink/30 hover:text-coral"}`}
              />
            </button>
          ))}
        </span>
      </div>
      {error && <p role="alert" className="text-xs font-medium text-coral">{t(error)}</p>}
    </li>
  );
}

// Stars to click for each food of a completed order
export function RateOrder({ order, onSaved }) {
  const [open, setOpen] = useState(false);
  // Two sizes of the same food share one rating
  const foods = [...new Map(order.items.map((item) => [item.itemId, item])).values()];

  if (!open && foods.every((item) => item.myStars)) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-4 text-sm font-semibold text-coral"
      >
        {t("Change your rating")}
      </button>
    );
  }

  return (
    <div className="mt-4 border-t border-ink/10 pt-3 text-sm text-ink">
      <h3 className="mb-1.5 font-bold">{t("How was the food?")}</h3>
      <ul className="space-y-1">
        {foods.map((item) => (
          <StarButtons key={item.itemId} item={item} onSaved={onSaved} />
        ))}
      </ul>
    </div>
  );
}
