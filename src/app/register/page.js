"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AuthCard from "@/components/AuthCard";
import Field from "@/components/Field";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { afterLogin } from "@/lib/afterLogin";
import { ask, authClient } from "@/lib/auth-client";
import { useAction } from "@/lib/useAction";
import { t } from "@/lib/text";

// The names must match the fields in lib/auth.js
const emptyForm = { first_name: "", last_name: "", email: "", phone_number: "", password: "" };

export default function RegisterPage() {
  const router = useRouter();
  const { refresh } = useAuth();
  const { busy, error, run } = useAction();

  const [form, setForm] = useState(emptyForm);
  const [confirm, setConfirm] = useState("");

  const bind = (field) => ({
    value: form[field],
    onChange: (event) => setForm({ ...form, [field]: event.target.value }),
  });

  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    run(async () => {
      if (form.password !== confirm) throw new Error("The two passwords are not the same");
      const name = `${form.first_name} ${form.last_name}`.trim();
      const { user } = await ask(authClient.signUp.email({ ...form, name }));
      await refresh();
      router.push(afterLogin(user));
    });
  }

  return (
    <AuthCard title="Create your account" text="It only takes a minute." onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <Field label="First name" maxLength={50} autoComplete="given-name" required {...bind("first_name")} />
        <Field label="Last name" maxLength={50} autoComplete="family-name" required {...bind("last_name")} />
      </div>
      <Field label="Email" type="email" autoComplete="email" required {...bind("email")} />
      <Field
        label="Phone number (optional)"
        type="tel"
        autoComplete="tel"
        pattern="\+?[0-9]{7,15}"
        title="7 to 15 digits, optionally starting with +"
        placeholder="+8801XXXXXXXXX"
        {...bind("phone_number")}
      />
      <Field
        label="Password"
        hint="At least 8 characters"
        type="password"
        autoComplete="new-password"
        minLength={8}
        required
        {...bind("password")}
      />
      <Field
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        required
      />

      {error && <p className="text-sm font-medium text-coral">{t(error)}</p>}

      <Button type="submit" className="w-full" disabled={busy}>
        {busy ? t("Please wait...") : t("Register")}
      </Button>

      <p className="text-center text-sm text-ink/60">
        {t("Already have an account?")}{" "}
        <Link href="/login" className="font-semibold text-coral">
          {t("Login")}
        </Link>
      </p>
    </AuthCard>
  );
}
