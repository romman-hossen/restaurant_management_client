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

export default function LoginPage() {
  const router = useRouter();
  const { refresh } = useAuth();
  const { busy, error, run } = useAction();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    run(async () => {
      const { user } = await ask(authClient.signIn.email({ email, password }));
      await refresh();
      router.push(afterLogin(user));
    });
  }

  return (
    <AuthCard title="Welcome back" text="Log in to order food and book a table." onSubmit={handleSubmit}>
      <Field
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Field
        label="Password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <p className="text-right text-sm">
        <Link href="/forgot-password" className="font-semibold text-coral">
          {t("Forgot password?")}
        </Link>
      </p>

      {error && <p className="text-sm font-medium text-coral">{t(error)}</p>}

      <Button type="submit" className="w-full" disabled={busy}>
        {busy ? t("Please wait...") : t("Login")}
      </Button>

      <p className="text-center text-sm text-ink/60">
        {t("New here?")}{" "}
        <Link href="/register" className="font-semibold text-coral">
          {t("Create an account")}
        </Link>
      </p>
    </AuthCard>
  );
}
