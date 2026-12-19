"use client";

import Link from "next/link";
import { useState } from "react";
import Card from "@/components/Card";
import Field from "@/components/Field";
import PasswordForm from "@/components/PasswordForm";
import Switch from "@/components/Switch";
import { Button } from "@/components/ui/button";
import { rememberLook } from "@/context/LookProvider";
import { patchData } from "@/lib/api";
import { showAfterReload } from "@/lib/notify";
import { useAction } from "@/lib/useAction";
import { t } from "@/lib/text";

const notifications = [
  ["notifyOrders", "New orders", "Count pending orders in the menu"],
  ["notifyReservations", "Reservations", "Count bookings that wait for you"],
  ["notifyMessages", "Customer messages", "Count messages you have not read"],
  ["notifyEmail", "Email notifications", "Also send new ones to the restaurant email"],
];

const socials = [
  ["facebook", "Facebook link"],
  ["instagram", "Instagram link"],
  ["x", "X link"],
];

const aboutNumbers = [
  ["yearsExperience", "Years of experience"],
  ["happyCustomers", "Happy customers"],
];

const protections = [
  "Passwords are saved scrambled, nobody can read them.",
  "Only admins can open the dashboard.",
  "A new password logs out your other devices.",
];

const themes = [
  ["default", "Dark", "bg-[#15141f]"],
  ["light", "Light", "bg-[#f4f1de]"],
];

export default function SettingsForm({ settings }) {
  const { busy, run } = useAction();
  const [edits, setEdits] = useState({}); // only what was changed
  const form = { ...settings, ...edits };

  const set = (field, value) => setEdits({ ...edits, [field]: value });
  const bind = (field) => ({
    value: form[field],
    onChange: (event) => set(field, event.target.value),
  });

  function handleSubmit(event) {
    event.preventDefault();
    run(async () => {
      await patchData("/settings", edits);
      rememberLook(form);
      // The menu, the footer and the theme read the settings when they load
      showAfterReload("Settings saved");
      window.location.reload();
    });
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1fr_20rem]">
      <form id="settings" onSubmit={handleSubmit} className="space-y-5">
        <Card title="Restaurant" text="Shown in the footer and on the Contact page">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Restaurant name" minLength={2} maxLength={60} required {...bind("name")} />
            <Field label="Restaurant email" type="email" {...bind("email")} />
            <Field
              label="Contact number"
              type="tel"
              pattern="\+?[0-9]{7,15}"
              title="7 to 15 digits, optionally starting with +"
              {...bind("phone")}
            />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Opens" type="time" required {...bind("openingTime")} />
              <Field label="Closes" type="time" required {...bind("closingTime")} />
            </div>
            <Field
              label="Restaurant address"
              as="textarea"
              maxLength={200}
              className="sm:col-span-2"
              {...bind("address")}
            />
            {socials.map(([field, label]) => (
              <Field
                key={field}
                label={label}
                type="url"
                pattern="https?://.+"
                placeholder="https://..."
                maxLength={300}
                {...bind(field)}
              />
            ))}
          </div>
        </Card>

        <Card title="About page" text="Your real numbers. An empty one is not shown.">
          <div className="grid gap-4 sm:grid-cols-2">
            {aboutNumbers.map(([field, label]) => (
              <Field
                key={field}
                label={label}
                pattern="[0-9]{1,6}\+?"
                title="A number like 10 or 10+"
                placeholder="10+"
                {...bind(field)}
              />
            ))}
          </div>
        </Card>

        <Card title="Notifications" text="The small counters in the dashboard menu">
          <ul className="space-y-4">
            {notifications.map(([field, label, text]) => (
              <li key={field} className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-ink">{t(label)}</p>
                  <p className="text-xs text-ink/60">{t(text)}</p>
                </div>
                <Switch
                  checked={form[field]}
                  label={label}
                  onChange={(checked) => set(field, checked)}
                />
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Appearance" text="The colours of the whole website">
          <div className="flex gap-3">
            {themes.map(([value, label, color]) => (
              <button
                key={value}
                type="button"
                aria-pressed={form.theme === value}
                onClick={() => set("theme", value)}
                className={`w-28 rounded-xl border-2 p-2 text-sm font-semibold text-ink ${
                  form.theme === value ? "border-coral" : "border-ink/10"
                }`}
              >
                <span className={`mb-2 block h-12 rounded-lg border border-ink/10 ${color}`} />
                {t(label)}
              </button>
            ))}
          </div>
        </Card>

        <Card title="Language" text="The language of the whole website">
          <select
            aria-label={t("Language")}
            value={form.language}
            onChange={(event) => set("language", event.target.value)}
            className="h-9 rounded-lg border border-input bg-card px-2 text-sm"
          >
            <option value="en">English</option>
            <option value="bn">বাংলা</option>
          </select>
        </Card>

        <div className="flex gap-2">
          <Button type="submit" disabled={busy || Object.keys(edits).length === 0}>
            {busy ? t("Saving...") : t("Save changes")}
          </Button>
          <Button type="button" variant="outline" onClick={() => setEdits({})}>
            {t("Cancel")}
          </Button>
        </div>
      </form>

      <div className="space-y-5">
        <Card title="Security" text="Change your own password">
          <PasswordForm />
        </Card>
        <Card title="Privacy & Security" text="How accounts are protected">
          <ul className="list-disc space-y-1.5 pl-4 text-sm text-ink/80">
            {protections.map((text) => (
              <li key={text}>{t(text)}</li>
            ))}
          </ul>
        </Card>
        <Card title="Your account" text="Name, email and phone number">
          <Button variant="outline" asChild>
            <Link href="/admin/profile">{t("Open my profile")}</Link>
          </Button>
        </Card>
      </div>
    </div>
  );
}
