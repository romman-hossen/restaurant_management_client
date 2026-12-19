"use client";

import Link from "next/link";
import { useState } from "react";
import { Dialog } from "radix-ui";
import { Menu, X } from "lucide-react";
import { adminLinks, isActive, navLinksFor } from "@/lib/navLinks";
import { t } from "@/lib/text";

// Phones and tablets: a round button at the bottom right that slides the menu up.
export default function MobileMenu({ pathname, user }) {
  const [open, setOpen] = useState(false);
  // Inside the dashboard the sheet also lists the dashboard sections
  const inAdmin = user?.role === "admin" && pathname.startsWith("/admin");
  const siteLinks = navLinksFor(user).filter((link) => !(inAdmin && link.match === "/admin"));
  if (user && !inAdmin) siteLinks.push({ href: "/profile", label: "Profile" });
  const groups = inAdmin
    ? [
        { title: "Dashboard", links: adminLinks },
        { title: "Website", links: siteLinks },
      ]
    : [{ links: siteLinks }];
  // Position of a link in the whole sheet, used to stagger the animation
  const order = groups.flatMap((group) => group.links.map((link) => link.href));

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label={t("Open menu")}
        className="fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-full bg-ink text-cream shadow-lg transition-transform active:scale-90 lg:hidden"
      >
        <Menu className="size-6" />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm duration-300 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:animate-none lg:hidden" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] overflow-y-auto rounded-t-3xl bg-cream px-5 pt-3 pb-6 shadow-2xl duration-300 ease-out data-open:animate-in data-open:slide-in-from-bottom data-closed:animate-out data-closed:slide-out-to-bottom motion-reduce:animate-none lg:hidden"
        >
          <div className="mx-auto h-1.5 w-12 rounded-full bg-ink/20" />
          <div className="mt-3 flex items-center justify-between">
            <Dialog.Title className="text-lg font-extrabold text-ink">{t("Menu")}</Dialog.Title>
            <Dialog.Close
              aria-label={t("Close menu")}
              className="flex size-10 items-center justify-center rounded-full bg-ink/5 text-ink transition-transform active:scale-90"
            >
              <X className="size-5" />
            </Dialog.Close>
          </div>

          {groups.map((group) => (
            <div key={group.title ?? "site"} className="mt-3">
              {group.title && (
                <p className="mb-1.5 text-xs font-bold uppercase tracking-widest text-ink/50">
                  {t(group.title)}
                </p>
              )}
              <ul className="grid grid-cols-2 gap-2">
                {group.links.map(({ href, label, match }) => {
                  const active = isActive(match ?? href, pathname);

                  return (
                    <li
                      key={href}
                      // Each link arrives a little after the one before it
                      style={{ animationDelay: `${100 + order.indexOf(href) * 25}ms` }}
                      className="animate-in fade-in-0 slide-in-from-bottom-4 fill-mode-both duration-300 motion-reduce:animate-none"
                    >
                      <Link
                        href={href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`block rounded-xl px-4 py-3 text-base font-semibold ${
                          active ? "bg-coral text-primary-foreground" : "bg-card text-ink"
                        }`}
                      >
                        {t(label)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
