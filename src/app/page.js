"use client";

import Link from "next/link";
import { Bike, CalendarDays, Leaf, Utensils } from "lucide-react";
import { FoodCategories, PopularItems } from "@/components/ShopSections";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { t } from "@/lib/text";

const HERO = "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600";

const services = [
  { icon: Bike, title: "Online Orders", text: "Fill your cart and follow your order.", href: "/orders" },
  { icon: CalendarDays, title: "Table Booking", text: "Reserve a table for your family.", href: "/reservations" },
  { icon: Leaf, title: "Fresh Ingredients", text: "Good food starts with good ingredients.", href: "/about" },
  { icon: Utensils, title: "Made to Order", text: "Your meal is cooked when you order it.", href: "/menu" },
];

// The home page shows only 6 items. Everything is on /items.
export default function Home() {
  const { user } = useAuth();

  return (
    <main>
      <section
        className="bg-hero bg-cover bg-center text-hero-foreground"
        style={{
          backgroundImage: `linear-gradient(rgb(21 20 31 / 0.72), rgb(21 20 31 / 0.86)), url(${HERO})`,
        }}
      >
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:py-24">
          <p className="text-sm font-bold uppercase tracking-widest text-gold">
            {t("Welcome to HungryMania")}
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold text-balance sm:text-6xl">
            {t("Delicious food, fresh from our kitchen")}
          </h1>
          <p className="mt-4 max-w-lg text-hero-foreground/85">
            {t("Order your favourite meal online or book a table and enjoy it with us.")}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link href={user === null ? "/login?next=/items" : "/items"}>
                {user === null ? t("Login to Order") : t("Order Food")}
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 bg-black/30 text-hero-foreground hover:bg-black/50 hover:text-hero-foreground dark:border-white/40 dark:bg-black/30 dark:hover:bg-black/50" asChild>
              <Link href="/menu">{t("See the menu")}</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl space-y-14 px-4 py-12">
        <FoodCategories limit={4} />
        <PopularItems limit={6} />

        <section className="space-y-5">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-ink">{t("Our Services")}</h2>
            <p className="mt-1 text-sm text-ink/60">{t("Everything you need for a good meal")}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, text, href }) => (
              <li key={title}>
                <Link
                  href={href}
                  className="block h-full rounded-2xl border border-ink/10 bg-card p-5 text-center shadow-sm hover:border-coral"
                >
                  <Icon className="mx-auto size-8 text-coral" />
                  <h3 className="mt-3 font-bold text-ink">{t(title)}</h3>
                  <p className="mt-1 text-sm text-ink/60">{t(text)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
