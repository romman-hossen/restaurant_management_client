"use client";

import { useState } from "react";
import Field from "@/components/Field";
import { Button } from "@/components/ui/button";
import { postData } from "@/lib/api";
import { useAction } from "@/lib/useAction";
import { t } from "@/lib/text";

// For a customer who forgot their password and contacted the restaurant
export default function ResetPassword({ customer }) {
  const { busy, run } = useAction();
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    run(async () => {
      await postData(`/customers/${customer.id}/password`, { new_password: password });
      setPassword("");
    }, "Password changed. Their older logins are closed.");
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
          setPassword(event.target.value);
        }}
        required
      />
      <Button type="submit" variant="outline" disabled={busy}>
        {busy ? t("Saving...") : t("Change password")}
      </Button>
    </form>
  );
}
