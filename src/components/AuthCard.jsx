import Link from "next/link";
import { CalendarDays, ShoppingCart, Star } from "lucide-react";
import Logo from "@/components/Logo";
import { t } from "@/lib/text";

const PHOTO = "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900";

const reasons = [
  { icon: ShoppingCart, text: "Order your favourite food online" },
  { icon: CalendarDays, text: "Book a table in a minute" },
  { icon: Star, text: "Give stars to the food you liked" },
];

// The box around the login and the register form: a photo on the left
// (computers only) and the logo with the form on the right.
export default function AuthCard({ title, text, onSubmit, children }) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-10 lg:max-w-6xl">
      <div className="grid w-full overflow-hidden rounded-3xl border border-ink/10 bg-card shadow-xl lg:grid-cols-2">
        <div
          className="hidden flex-col justify-end bg-hero bg-cover bg-center p-10 text-hero-foreground lg:flex"
          style={{
            backgroundImage: `linear-gradient(rgb(21 20 31 / 0.35), rgb(21 20 31 / 0.92)), url(${PHOTO})`,
          }}
        >
          <p className="text-3xl font-extrabold text-balance">
            {t("Delicious food, fresh from our kitchen")}
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {reasons.map(({ icon: Icon, text: reason }) => (
              <li key={reason} className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-gold">
                  <Icon className="size-4" />
                </span>
                {t(reason)}
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          className="mx-auto w-full max-w-md space-y-5 self-center p-6 sm:p-8 [&_input]:h-10"
        >
          <div className="text-center">
            <Link href="/" aria-label="HungryMania home" className="inline-block">
              <Logo
                light={{ src: "/HungryLOgo.png", width: 1091, height: 366 }}
                dark={{ src: "/logo-footer-dark.webp", width: 900, height: 302 }}
                className="h-16 w-auto"
              />
            </Link>
            <h1 className="mt-5 text-2xl font-extrabold text-ink">{t(title)}</h1>
            <p className="mt-1 text-sm text-ink/60">{t(text)}</p>
          </div>
          {children}
        </form>
      </div>
    </main>
  );
}
