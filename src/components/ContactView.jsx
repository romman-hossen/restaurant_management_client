"use client";

import { useState } from "react";
import ContactList from "@/components/ContactList";
import SocialLinks from "@/components/SocialLinks";
import Field from "@/components/Field";
import { Button } from "@/components/ui/button";
import { postData } from "@/lib/api";
import { useAction } from "@/lib/useAction";
import { useList } from "@/lib/useList";
import { useOnLeave } from "@/lib/useOnLeave";
import { t } from "@/lib/text";

const emptyForm = { name: "", email: "", subject: "", message: "" };

export default function ContactView() {
  const settings = useList("/settings").items;
  const { busy, error, run } = useAction();
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent] = useState(false);
  useOnLeave(() => setSent(false));

  const bind = (field) => ({
    value: form[field],
    onChange: (event) => {
      setSent(false);
      setForm({ ...form, [field]: event.target.value });
    },
  });

  function handleSubmit(event) {
    event.preventDefault();
    run(async () => {
      await postData("/messages", form);
      setForm(emptyForm);
      setSent(true);
    });
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-12">
      <div className="grid items-start gap-6 md:grid-cols-[20rem_1fr]">
        <section className="rounded-2xl border border-ink/10 bg-card p-6 shadow-sm">
          <h2 className="text-xl font-extrabold text-ink">{t("Contact Information")}</h2>
          <p className="mt-1 mb-5 text-sm text-ink/60">{t("We are happy to help you.")}</p>
          <ContactList settings={settings} />
          <SocialLinks settings={settings} title="Follow Us" />
        </section>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-ink/10 bg-card p-6 shadow-sm"
        >
          <h2 className="text-xl font-extrabold text-ink">{t("Send Us a Message")}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Your name" minLength={2} maxLength={80} required {...bind("name")} />
            <Field label="Your email" type="email" required {...bind("email")} />
          </div>
          <Field label="Subject" minLength={2} maxLength={120} required {...bind("subject")} />
          <Field
            label="Message"
            as="textarea"
            rows={5}
            minLength={5}
            maxLength={2000}
            required
            {...bind("message")}
          />
          {error && <p role="alert" className="text-sm font-medium text-coral">{t(error)}</p>}
          {sent && (
            <p role="status" className="text-sm font-semibold text-ink">
              {t("Thank you! We got your message.")}
            </p>
          )}
          <Button type="submit" disabled={busy}>
            {busy ? t("Sending...") : t("Send message")}
          </Button>
        </form>
      </div>

      {settings.address && (
        <section className="space-y-4">
          <h2 className="text-xl font-extrabold text-ink">{t("Our Location")}</h2>
          <iframe
            title={t("Restaurant location on the map")}
            src={`https://www.google.com/maps?q=${encodeURIComponent(settings.address)}&output=embed`}
            loading="lazy"
            className="h-80 w-full rounded-2xl border border-ink/10"
          />
        </section>
      )}
    </div>
  );
}
