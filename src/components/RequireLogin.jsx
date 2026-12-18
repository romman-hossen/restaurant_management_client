"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { t } from "@/lib/text";

function Notice({ title, children }) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <h1 className="text-2xl font-extrabold text-ink">{t(title)}</h1>
      {children}
    </main>
  );
}

// Shows the page only to somebody who is logged in, or only to an admin.
// The server checks this again for every request.
export default function RequireLogin({ admin, children }) {
  const pathname = usePathname();
  const { user } = useAuth();

  if (user === undefined) {
    return <p className="flex-1 p-10 text-center text-sm text-ink/60">{t("Loading...")}</p>;
  }

  if (!user) {
    const next = `?next=${encodeURIComponent(pathname)}`;
    return (
      <Notice title="Please log in">
        <div className="flex gap-2">
          <Button asChild>
            <Link href={`/login${next}`}>{t("Login")}</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href={`/register${next}`}>{t("Register")}</Link>
          </Button>
        </div>
      </Notice>
    );
  }

  if (admin && user.role !== "admin") {
    return (
      <Notice title="Only for admins">
        <p className="text-sm text-ink/70">{t("Your account has no access to the dashboard.")}</p>
        <Button asChild>
          <Link href="/">{t("Back to home")}</Link>
        </Button>
      </Notice>
    );
  }

  return children;
}
