"use client";

import { useState } from "react";
import Field from "@/components/Field";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { postData } from "@/lib/api";
import { useAction } from "@/lib/useAction";
import { t } from "@/lib/text";

const emptyForm = { current: "", next: "", confirm: "" };

export default function PasswordForm() {
  const { startSession } = useAuth();
  const { busy, error, run } = useAction();
  const [form, setForm] = useState(emptyForm);
  const [done, setDone] = useState(false);

  const bind = (field) => ({
    type: "password",
    required: true,
    value: form[field],
    onChange: (event) => {
      setDone(false);
      setForm({ ...form, [field]: event.target.value });
    },
  });

  function handleSubmit(event) {
    event.preventDefault();
    run(async () => {
      if (form.next !== form.confirm) throw new Error("The two new passwords are not the same");
      // Every older login stops working, so the server sends a new one
      const session = await postData("/auth/password", {
        current_password: form.current,
        new_password: form.next,
      });
      startSession(session);
      setForm(emptyForm);
      setDone(true);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label="Current password" autoComplete="current-password" {...bind("current")} />
      <Field
        label="New password"
        hint="At least 8 characters"
        autoComplete="new-password"
        minLength={8}
        {...bind("next")}
      />
      <Field label="Confirm new password" autoComplete="new-password" {...bind("confirm")} />
      {error && <p className="text-sm font-medium text-coral">{t(error)}</p>}
      {done && (
        <p role="status" className="text-sm font-semibold text-ink">
          {t("Password changed. Other devices are logged out.")}
        </p>
      )}
      <Button type="submit" disabled={busy}>
        {busy ? t("Please wait...") : t("Change password")}
      </Button>
    </form>
  );
}
