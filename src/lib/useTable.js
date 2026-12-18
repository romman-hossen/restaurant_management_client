"use client";

import { useState } from "react";

// True when one of the texts contains what was typed
export function matches(search, ...texts) {
  const wanted = search.trim().toLowerCase();
  return texts.some((text) => String(text ?? "").toLowerCase().includes(wanted));
}

// Cuts a long list into pages of 10
export function usePages(items, size = 10) {
  const [wanted, setPage] = useState(1);
  const pages = Math.max(1, Math.ceil(items.length / size));
  const page = Math.min(wanted, pages); // the list may have become shorter
  const start = (page - 1) * size;
  const visible = items.slice(start, start + size);

  return {
    visible,
    pager: { page, pages, setPage, start, shown: visible.length, total: items.length },
  };
}
