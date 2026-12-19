"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";
import MobileMenu from "@/components/MobileMenu";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/lib/cart";
import { isActive, navLinksFor } from "@/lib/navLinks";
import { t } from "@/lib/text";

// Computers: the links sit in the top bar.
function NavLinks({ pathname, user }) {
  return (
    <ul className="hidden items-center justify-center gap-1 lg:flex xl:gap-1.5">
      {navLinksFor(user).map(({ href, label, match }) => {
        const active = isActive(match ?? href, pathname);

        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={`block whitespace-nowrap rounded-full px-2 py-1.5 text-sm font-medium transition-colors xl:px-3 ${
                active ? "bg-coral/15 text-coral" : "text-ink hover:text-coral"
              }`}
            >
              {t(label)}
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
  const inCart = useCart().reduce((sum, line) => sum + line.quantity, 0);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
        <nav className="mx-auto w-full max-w-6xl px-4">
          <div className="grid min-h-16 grid-cols-[1fr_auto] items-center justify-center gap-x-3 lg:grid-cols-[1fr_auto_1fr]">
            <Link
              href="/"
              aria-label="HungryMania home"
              className="flex shrink-0 items-center justify-self-start"
            >
              <Logo
                light={{ src: "/LOGO-nav.webp", width: 1692, height: 513 }}
                dark={{ src: "/logo-dark.webp", width: 900, height: 273, preload: true }}
                className="h-9 w-auto sm:h-10"
              />
            </Link>

            <NavLinks pathname={pathname} user={user} />

            <div className="flex items-center justify-self-end gap-1 sm:gap-2">
              <Button variant="ghost" size="icon" className="relative text-ink" asChild>
                <Link href="/cart" aria-label={t("Cart, {0} items", inCart)}>
                  <ShoppingCart className="size-5" />
                  {inCart > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-coral px-1 text-[10px] font-bold text-primary-foreground">
                      {inCart}
                    </span>
                  )}
                </Link>
              </Button>

              {user && (
                <>
                  <Link
                    href="/profile"
                    className="hidden max-w-32 truncate text-sm font-medium text-ink hover:text-coral sm:inline"
                  >
                    {t("Hi, {0}", user.first_name)}
                  </Link>
                  <Button size="sm" onClick={logout}>
                    {t("Logout")}
                  </Button>
                </>
              )}
              {user === null && (
                <>
                  <Button variant="ghost" size="sm" className="text-ink" asChild>
                    <Link href="/login">{t("Login")}</Link>
                  </Button>
                  <Button size="sm" asChild>
                    <Link href="/register">{t("Register")}</Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </nav>
      </header>
      <MobileMenu pathname={pathname} user={user} />
    </>
  );
}
