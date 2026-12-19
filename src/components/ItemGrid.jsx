"use client";

import { useState } from "react";
import { Rating } from "@/components/Rating";
import { Button } from "@/components/ui/button";
import { addToCart, lineKey, useCart } from "@/lib/cart";
import { formatPrice, imageSrc } from "@/lib/format";
import { showSuccess } from "@/lib/notify";
import { t } from "@/lib/text";

// The price of a card, the choice of size and the "Add to cart" button
function BuyBox({ item }) {
  const cart = useCart();
  const [choice, setChoice] = useState("");
  const variant = item.variants.find((v) => v.name === choice) ?? item.variants[0];
  const price = variant ? variant.price : item.basePrice;
  const inCart = cart.find((line) => line.key === lineKey(item.id, variant?.name ?? ""));

  let label = t("Add to cart");
  if (!item.isAvailable) label = t("Not available");
  else if (!(price > 0)) label = t("Price coming soon");
  else if (inCart) label = t("In cart ({0}) +1", inCart.quantity);

  return (
    <div className="mt-auto w-full space-y-2 pt-2">
      {item.variants.length > 0 && (
        <select
          aria-label={t("Option for {0}", item.name)}
          value={variant.name}
          onChange={(e) => setChoice(e.target.value)}
          className="h-8 w-full rounded-lg border border-input bg-card px-2 text-sm"
        >
          {item.variants.map((v) => (
            <option key={v.name} value={v.name}>
              {v.name}
            </option>
          ))}
        </select>
      )}

      {price > 0 && <p className="text-sm font-extrabold text-ink">{formatPrice(price)}</p>}

      <Button
        size="sm"
        className="w-full"
        disabled={!item.isAvailable || !(price > 0)}
        onClick={() => {
          addToCart(item, variant);
          showSuccess("Added to your cart");
        }}
      >
        {label}
      </Button>
    </div>
  );
}

// Shows food cards. "shop" adds buying, onDelete adds a delete button.
export default function ItemGrid({ items, onDelete, shop }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
      {items.map((item) => (
        <li
          key={item.id}
          className="flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-card shadow-sm animate-in fade-in-0 slide-in-from-bottom-2 duration-300 motion-reduce:animate-none"
        >
          {/* Our pictures are already small; links can point to any site */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc(item.imageUrl)}
            alt={item.name}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="flex flex-1 flex-col items-start gap-1 p-3">
            <h3 className="font-bold text-ink">{item.name}</h3>
            <p className="text-xs font-medium uppercase tracking-wide text-coral">
              {item.category}
            </p>
            <Rating rating={item.rating} count={item.ratingCount} />
            {item.description && (
              <p className="line-clamp-2 text-sm text-ink/60">{item.description}</p>
            )}
            {shop && <BuyBox item={item} />}
            {onDelete && (
              <Button
                size="sm"
                variant="destructive"
                className="mt-2 w-full"
                aria-label={t("Delete {0}", item.name)}
                onClick={() => onDelete(item)}
              >
                {t("Delete")}
              </Button>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
