"use client";

import Link from "next/link";
import ContactList from "@/components/ContactList";
import Logo from "@/components/Logo";
import SocialLinks from "@/components/SocialLinks";
import { useList } from "@/lib/useList";
import { t } from "@/lib/text";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const services = [
  { href: "/orders", label: "Online Orders" },
  { href: "/reservations", label: "Table Booking" },
  { href: "/items", label: "Food Items" },
  { href: "/categories", label: "Categories" },
];

function FooterLinks({ title, links }) {
  return (
    <div>
      <h3 className="text-sm font-bold uppercase tracking-widest text-ink">{t(title)}</h3>
      <ul className="mt-4 space-y-2.5">
        {links.map(({ href, label }) => (
          <li key={label}>
            <Link href={href} className="text-sm text-ink/70 transition-colors hover:text-coral">
              {t(label)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const { name = "HungryMania", ...contact } = useList("/settings").items;

  return (
    <footer className="mt-16 border-t border-ink/10 bg-sand/25 dark:bg-card">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" aria-label="HungryMania home" className="inline-block">
            <Logo
              light={{ src: "/HungryLOgo.png", width: 1091, height: 366 }}
              dark={{ src: "/logo-footer-dark.webp", width: 900, height: 302 }}
              className="h-14 w-auto"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink/70">
            {t("Fresh, hot and made to order. Browse the menu, fill your cart and let the kitchen do the rest.")}
          </p>
          <SocialLinks settings={contact} />
        </div>

        <FooterLinks title="Quick Links" links={quickLinks} />
        <FooterLinks title="Our Services" links={services} />

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-ink">{t("Contact Us")}</h3>
          <div className="mt-4">
            <ContactList settings={contact} />
          </div>
        </div>
      </div>

      <div className="border-t border-ink/10">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 pt-4 pb-24 text-xs text-ink/60 lg:pb-4">
          <p>{t("© {0}. All rights reserved.", name)}</p>
          <p>{t("Food & Restaurant Hub")}</p>
        </div>
      </div>
    </footer>
  );
}
