"use client";

import { useState } from "react";
import Field from "@/components/Field";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { ask, authClient } from "@/lib/auth-client";
import { useAction } from "@/lib/useAction";
import { useOnLeave } from "@/lib/useOnLeave";
import { t } from "@/lib/text";

const emptyForm = { current: "", next: "", confirm: "" };

export default function PasswordForm() {
  const { refresh } = useAuth();
  const { busy, run } = useAction();
  const [form, setForm] = useState(emptyForm);
  useOnLeave(() => {
    setForm(emptyForm);
  });

  const bind = (field) => ({
    type: "password",
    required: true,
    value: form[field],
    onChange: (event) => {
      setForm({ ...form, [field]: event.target.value });
    },
  });

  function handleSubmit(event) {
    event.preventDefault();
    run(async () => {
      if (form.next !== form.confirm) throw new Error("The two new passwords are not the same");
      await ask(
        authClient.changePassword({
          currentPassword: form.current,
          newPassword: form.next,
          revokeOtherSessions: true,
        }),
      );
      await refresh();
      setForm(emptyForm);
    }, "Password changed. Other devices are logged out.");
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
      <Button type="submit" disabled={busy}>
        {busy ? t("Please wait...") : t("Change password")}
      </Button>
    </form>
  );
}
