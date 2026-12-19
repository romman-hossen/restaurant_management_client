"use client";

import { useState } from "react";
import Field from "@/components/Field";
import { Button } from "@/components/ui/button";
import { postData } from "@/lib/api";
import { useAction } from "@/lib/useAction";
import { t } from "@/lib/text";

// For a customer who forgot their password and contacted the restaurant
export default function ResetPassword({ customer }) {
  const { busy, error, run } = useAction();
  const [password, setPassword] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    run(async () => {
      await postData(`/customers/${customer.id}/password`, { new_password: password });
      setPassword("");
      setDone(true);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-3 border-t border-ink/10 pt-4">
      <Field
        label="Set a new password"
        hint="At least 8 characters. Make sure it is really them, then tell them the new password."
        type="password"
        autoComplete="new-password"
        minLength={8}
        value={password}
        onChange={(event) => {
          setDone(false);
          setPassword(event.target.value);
        }}
        required
      />
      {error && <p role="alert" className="text-sm font-medium text-coral">{t(error)}</p>}
      {done && (
        <p role="status" className="text-sm font-semibold text-ink">
          {t("Password changed. Their older logins are closed.")}
        </p>
      )}
      <Button type="submit" variant="outline" disabled={busy}>
        {busy ? t("Saving...") : t("Change password")}
      </Button>
    </form>
  );
}
