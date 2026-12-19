"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AuthCard from "@/components/AuthCard";
import Field from "@/components/Field";
import NextLink from "@/components/NextLink";
import { Button } from "@/components/ui/button";
import { afterLogin } from "@/lib/afterLogin";
import { ask, authClient } from "@/lib/auth-client";
import { showAfterReload, showInfo } from "@/lib/notify";
import { useAction } from "@/lib/useAction";
import { t } from "@/lib/text";

export default function LoginPage() {
  const { busy, run } = useAction();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // proxy.js sent somebody here from a page that needs a login
  useEffect(() => {
    if (window.location.search.includes("next=")) showInfo("Please log in to open this page.");
  }, []);

  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    run(async () => {
      const { user } = await ask(authClient.signIn.email({ email, password }));
      showAfterReload("Welcome back! You are logged in.");
      // A full page load, so nothing from before the login is shown
      window.location.assign(afterLogin(user));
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


      <Button type="submit" size="lg" className="h-10 w-full" disabled={busy}>
        {busy ? t("Please wait...") : t("Login")}
      </Button>

      <p className="text-center text-sm text-ink/60">
        {t("New here?")}{" "}
        <NextLink href="/register">{t("Create an account")}</NextLink>
      </p>
    </AuthCard>
  );
}
