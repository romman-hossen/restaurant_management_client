"use client";

import { useState } from "react";
import Badge from "@/components/admin/Badge";
import Card from "@/components/Card";
import Field from "@/components/Field";
import PasswordForm from "@/components/PasswordForm";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { patchData } from "@/lib/api";
import { formatDate, fullName, today } from "@/lib/format";
import { useAction } from "@/lib/useAction";
import { useOnLeave } from "@/lib/useOnLeave";
import { t } from "@/lib/text";

const FIELDS = ["first_name", "last_name", "email", "phone_number", "date_of_birth", "address"];

// Used for customers (/profile) and for admins (/admin/profile). "children" are
// extra cards at the end.
export default function ProfileView({ children }) {
  const { user, refresh } = useAuth();
  const { busy, error, run } = useAction();
  const [edits, setEdits] = useState({}); // only what was changed
  const [saved, setSaved] = useState(false);
  useOnLeave(() => setSaved(false));

  const filled = FIELDS.filter((field) => user[field]).length;
  const percent = Math.round((filled / FIELDS.length) * 100);

  const bind = (field) => ({
    value: edits[field] ?? user[field] ?? "",
    onChange: (event) => {
      setSaved(false);
      setEdits({ ...edits, [field]: event.target.value });
    },
  });

  function handleSubmit(event) {
    event.preventDefault();
    run(async () => {
      await patchData("/auth/me", edits);
      await refresh();
      setEdits({});
      setSaved(true);
    });
  }

  const facts = [
    { label: "Role", value: <Badge value={user.role} /> },
    { label: "Account", value: <Badge value={user.is_active ? "active" : "inactive"} /> },
    { label: "Joined", value: formatDate(user.createdAt) },
    { label: "User ID", value: `#${user.id.slice(-6).toUpperCase()}` },
  ];

  return (
    <div className="space-y-5">
      <header className="flex items-center gap-4 rounded-2xl bg-hero p-5 text-hero-foreground">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-coral text-xl font-extrabold text-primary-foreground">
          {user.first_name[0].toUpperCase()}
        </span>
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-extrabold">{fullName(user)}</h1>
          <p className="truncate text-sm text-hero-foreground/80">{user.email}</p>
        </div>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[1fr_18rem]">
        <Card title="Personal information">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="First name" maxLength={50} required {...bind("first_name")} />
              <Field label="Last name" maxLength={50} required {...bind("last_name")} />
              <Field label="Email" type="email" required {...bind("email")} />
              <Field
                label="Phone"
                type="tel"
                pattern="\+?[0-9]{7,15}"
                title="7 to 15 digits, optionally starting with +"
                {...bind("phone_number")}
              />
              <Field label="Date of birth" type="date" max={today()} {...bind("date_of_birth")} />
              <Field label="Address" maxLength={200} {...bind("address")} />
            </div>
            {error && <p role="alert" className="text-sm font-medium text-coral">{t(error)}</p>}
            {saved && (
              <p role="status" className="text-sm font-semibold text-ink">
                {t("Profile saved.")}
              </p>
            )}
            <Button type="submit" disabled={busy || Object.keys(edits).length === 0}>
              {busy ? t("Saving...") : t("Save profile")}
            </Button>
          </form>
        </Card>

        <Card title="Account details">
          <dl className="space-y-3 text-sm">
            {facts.map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between gap-3">
                <dt className="text-ink/60">{t(label)}</dt>
                <dd className="font-semibold text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 space-y-1.5">
            <p className="flex justify-between text-sm">
              <span className="text-ink/60">{t("Profile complete")}</span>
              <span className="font-semibold text-ink">{percent}%</span>
            </p>
            <div className="h-2 overflow-hidden rounded-full bg-coral/20">
              <div className="h-full rounded-full bg-coral" style={{ width: `${percent}%` }} />
            </div>
          </div>
        </Card>

        <Card title="Change password">
          <PasswordForm />
        </Card>
        {children}
      </div>
    </div>
  );
}
