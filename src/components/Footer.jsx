import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { FiClock, FiMapPin } from "react-icons/fi";

const explore = [
  { href: "/", label: "All Items" },
  { href: "/cart", label: "Cart" },
  { href: "/dashboard", label: "Dashboard" },
];

const account = [
  { href: "/login", label: "Login" },
  { href: "/register", label: "Register" },
];

const socials = [
  { href: "#", label: "Facebook", icon: FaFacebookF },
  { href: "#", label: "Instagram", icon: FaInstagram },
  { href: "#", label: "X", icon: FaXTwitter },
];

function FooterLinks({ title, links }) {
  return (
    <div>
      <h3 className="text-sm font-bold uppercase tracking-widest text-ink">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {links.map(({ href, label }) => (
          <li key={label}>
            <Link href={href} className="text-sm text-ink/70 transition-colors hover:text-coral">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-ink/10 bg-sand/25">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" aria-label="HungryMania home" className="inline-block">
            <Image
              src="/HungryLOgo.png"
              alt="HungryMania - Food & Restaurant Hub"
              width={1091}
              height={366}
              className="h-14 w-auto"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink/70">
            Fresh, hot and made to order. Browse the menu, fill your cart and
            let the kitchen do the rest.
          </p>

          <div className="mt-5 flex items-center gap-2">
            {socials.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex size-9 items-center justify-center rounded-full bg-ink text-cream transition-colors hover:bg-coral"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterLinks title="Explore" links={explore} />
        <FooterLinks title="Account" links={account} />

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-ink">Visit us</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink/70">
            <li className="flex items-start gap-2.5">
              <FiClock className="mt-0.5 size-4 shrink-0 text-coral" />
              Open daily, 10:00 AM – 11:00 PM
            </li>
            <li className="flex items-start gap-2.5">
              <FiMapPin className="mt-0.5 size-4 shrink-0 text-coral" />
              Your restaurant address here
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink/10">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-ink/60">
          <p>© HungryMania. All rights reserved.</p>
          <p>Food &amp; Restaurant Hub</p>
        </div>
      </div>
    </footer>
  );
}
