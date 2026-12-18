"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import RequireLogin from "@/components/RequireLogin";
import { useAuth } from "@/context/AuthContext";
import { DATA_CHANGED } from "@/lib/api";
import { adminLinks, isActive } from "@/lib/navLinks";
import { useList } from "@/lib/useList";
import { usePolling } from "@/lib/usePolling";
import { t } from "@/lib/text";

const rowClass =
  "relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors";

function Sidebar({ open, onToggle }) {
  const pathname = usePathname();
  const { logout } = useAuth();
  const { items: alerts, reload } = useList("/alerts");

  // Count again after every change, and every 30 seconds
  useEffect(() => {
    window.addEventListener(DATA_CHANGED, reload);
    return () => window.removeEventListener(DATA_CHANGED, reload);
  }, [reload]);
  usePolling(reload, 30000);

  const ToggleIcon = open ? PanelLeftClose : PanelLeftOpen;

  return (
    <aside
      className={`hidden shrink-0 border-r border-ink/10 bg-white md:block ${open ? "w-60" : "w-16"}`}
    >
      <nav
        aria-label={t("Dashboard")}
        className="sticky top-20 max-h-[calc(100dvh-5rem)] space-y-1 overflow-y-auto p-3"
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-label={open ? t("Make the menu small") : t("Make the menu wide")}
          className={`${rowClass} text-ink/60 hover:bg-sand/40`}
        >
          <ToggleIcon className="size-4 shrink-0" />
          {open && <span className="text-xs uppercase tracking-widest">{t("Dashboard")}</span>}
        </button>

        {adminLinks.map(({ href, label, icon: Icon, alert }) => {
          const active = isActive(href, pathname);
          const count = alerts[alert] ?? 0;

          return (
            <Link
              key={href}
              href={href}
              title={open ? undefined : t(label)}
              aria-label={count > 0 ? t("{0}, {1} new", t(label), count) : t(label)}
              aria-current={active ? "page" : undefined}
              className={`${rowClass} ${active ? "bg-coral text-white" : "text-ink hover:bg-sand/40"}`}
            >
              <Icon className="size-4 shrink-0" />
              {open && t(label)}
              {count > 0 && (
                <span
                  className={`flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-[11px] font-bold text-white ${
                    open ? "ml-auto" : "absolute -top-0.5 right-0"
                  }`}
                >
                  {count}
                </span>
              )}
            </Link>
          );
        })}

        <button
          type="button"
          onClick={logout}
          title={open ? undefined : t("Logout")}
          aria-label={t("Logout")}
          className={`${rowClass} text-ink hover:bg-sand/40`}
        >
          <LogOut className="size-4 shrink-0" />
          {open && t("Logout")}
        </button>
      </nav>
    </aside>
  );
}

// Every dashboard page sits next to the left menu. On phones the menu is
// behind the round button at the bottom right.
function Dashboard({ children }) {
  const [open, setOpen] = useState(true);
  const { theme } = useList("/settings").items;

  return (
    <div
      className={`flex min-h-[calc(100dvh-5rem)] w-full flex-1 ${theme === "light" ? "bg-white" : ""}`}
    >
      <Sidebar open={open} onToggle={() => setOpen(!open)} />
      <main className="min-w-0 flex-1 px-4 py-6 md:px-8">
        <div className="mx-auto w-full max-w-5xl space-y-5">{children}</div>
      </main>
    </div>
  );
}

export default function AdminLayout({ children }) {
  return (
    <RequireLogin admin>
      <Dashboard>{children}</Dashboard>
    </RequireLogin>
  );
}
