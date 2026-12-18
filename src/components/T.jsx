"use client";

import { t } from "@/lib/text";

// <T>Some text</T> for pages that are built on the server
export default function T({ children }) {
  return t(children);
}
