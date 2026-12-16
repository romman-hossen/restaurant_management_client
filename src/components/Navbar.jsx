"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

const links = [
  { href: "/", label: "All Items" },
  { href: "/cart", label: "Cart" },
  { href: "/dashboard", label: "Dashboard" },
];

function NavLinks({ pathname, className = "" }) {
  return (
    <ul className={className}>
      {links.map(({ href, label }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);

        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={`whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-sand/50 ${
                active ? "bg-sand/60 text-coral" : "text-ink"
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth(); // user is null when nobody is logged in

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
      <nav className="mx-auto w-full max-w-6xl px-4">
        <div className="grid min-h-20 grid-cols-[1fr_auto] items-center justify-center gap-x-3 md:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            aria-label="HungryMania home"
            className="flex shrink-0 items-center justify-self-start py-2"
          >
            <Image
              src="/LOGO-nav.webp"
              alt="HungryMania - Food & Restaurant Hub"
              width={1692}
              height={513}
              priority
              className="h-11 w-auto sm:h-12"
            />
          </Link>

          <NavLinks
            pathname={pathname}
            className="hidden items-center justify-center gap-1 md:flex"
          />

          <div className="flex items-center justify-self-end gap-1 sm:gap-2">
            {user ? (
              <>
                <span className="hidden text-sm font-medium text-ink sm:inline">
                  Hi, {user.first_name}
                </span>
                <Button size="sm" onClick={logout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" className="text-ink" asChild>
                  <Link href="/login">Login</Link>
                </Button>
                <Button size="sm" asChild>
                  <Link href="/register">Register</Link>
                </Button>
              </>
            )}
          </div>
        </div>

        <NavLinks
          pathname={pathname}
          className="flex items-center justify-center gap-1 overflow-x-auto pb-2 md:hidden"
        />
      </nav>
    </header>
  );
}
