"use client";

import { useState } from "react";
import Field from "@/components/Field";
import { Button } from "@/components/ui/button";
import { postData } from "@/lib/api";
import { useAction } from "@/lib/useAction";
import { t } from "@/lib/text";

const emptyForm = { first_name: "", last_name: "", email: "", phone_number: "", password: "" };

export default function CustomerForm({ onSaved }) {
  const { busy, error, run } = useAction();
  const [form, setForm] = useState(emptyForm);

  const bind = (field) => ({
    autoComplete: "off",
    value: form[field],
    onChange: (event) => setForm({ ...form, [field]: event.target.value }),
  });

  function handleSubmit(event) {
    event.preventDefault();
    run(async () => {
      await postData("/customers", form);
      await onSaved();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Field label="First name" maxLength={50} required {...bind("first_name")} />
        <Field label="Last name" maxLength={50} required {...bind("last_name")} />
      </div>
      <Field label="Email" type="email" required {...bind("email")} />
      <Field
        label="Phone (optional)"
        type="tel"
        pattern="\+?[0-9]{7,15}"
        title="7 to 15 digits, optionally starting with +"
        {...bind("phone_number")}
      />
      <Field
        label="First password"
        hint="At least 8 characters. The customer can change it in their profile."
        type="password"
        minLength={8}
        required
        {...bind("password")}
        autoComplete="new-password"
      />
      {error && <p role="alert" className="text-sm font-medium text-coral">{t(error)}</p>}
      <Button type="submit" className="w-full" disabled={busy}>
        {busy ? t("Saving...") : t("Add customer")}
      </Button>
    </form>
  );
}
