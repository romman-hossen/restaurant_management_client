"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const className = "font-semibold text-coral";

function LinkWithNext({ href, children }) {
  const next = useSearchParams().get("next");

  return (
    <Link href={next ? `${href}?next=${encodeURIComponent(next)}` : href} className={className}>
      {children}
    </Link>
  );
}

// Between login and register: remembers the page that somebody wanted to open
export default function NextLink(props) {
  return (
    <Suspense fallback={<Link {...props} className={className} />}>
      <LinkWithNext {...props} />
    </Suspense>
  );
}
