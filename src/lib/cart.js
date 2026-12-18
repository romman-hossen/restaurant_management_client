"use client";

import { useSyncExternalStore } from "react";

// The customer's cart is kept in the browser until the order is placed.
const KEY = "cart";
const EMPTY = [];
const listeners = new Set();
let cache = { raw: null, lines: EMPTY };

function read() {
  const raw = localStorage.getItem(KEY);
  if (raw !== cache.raw) {
    let lines = EMPTY;
    try {
      const saved = JSON.parse(raw);
      if (Array.isArray(saved)) lines = saved;
    } catch {
      // A broken value counts as an empty cart
    }
    cache = { raw, lines };
  }
  return cache.lines;
}

function write(lines) {
  localStorage.setItem(KEY, JSON.stringify(lines));
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener("storage", listener); // changes from another tab
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export const useCart = () => useSyncExternalStore(subscribe, read, () => EMPTY);

export const lineKey = (itemId, variant) => `${itemId}|${variant}`;

export function addToCart(item, variant) {
  const lines = read();
  const key = lineKey(item.id, variant?.name ?? "");

  if (lines.some((line) => line.key === key)) {
    write(
      lines.map((line) =>
        line.key === key ? { ...line, quantity: Math.min(50, line.quantity + 1) } : line,
      ),
    );
    return;
  }

  write([
    ...lines,
    {
      key,
      itemId: item.id,
      variant: variant?.name ?? "",
      name: item.name,
      price: variant?.price ?? item.basePrice,
      taxRate: item.taxRate,
      imageUrl: item.imageUrl,
      quantity: 1,
    },
  ]);
}

export function setQuantity(key, quantity) {
  write(
    quantity < 1
      ? read().filter((line) => line.key !== key)
      : read().map((line) =>
          line.key === key ? { ...line, quantity: Math.min(50, quantity) } : line,
        ),
  );
}

export const clearCart = () => write([]);

// Puts today's name, price and picture on each line. "problem" says why a line
// cannot be ordered any more.
export function checkLines(lines, items) {
  const menu = new Map(items.map((item) => [item.id, item]));

  return lines.map((line) => {
    const item = menu.get(line.itemId);
    if (!item) return { ...line, problem: "No longer on the menu" };

    const option = item.variants.find((v) => v.name === line.variant);
    const price = item.variants.length > 0 ? option?.price : item.basePrice;
    const fresh = {
      ...line,
      name: item.name,
      imageUrl: item.imageUrl,
      taxRate: item.taxRate,
      price: price ?? line.price,
    };

    if (!item.isAvailable) return { ...fresh, problem: "Not available right now" };
    if (item.variants.length > 0 && !option) {
      return { ...fresh, problem: "This option is gone. Add the item again." };
    }
    if (item.variants.length === 0 && line.variant) {
      return { ...fresh, problem: "This option is gone. Add the item again." };
    }
    if (!(price > 0)) return { ...fresh, problem: "No price yet" };
    return fresh;
  });
}
