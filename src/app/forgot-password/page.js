"use client";

import Link from "next/link";
import Card from "@/components/Card";
import ContactList from "@/components/ContactList";
import { useList } from "@/lib/useList";
import { t } from "@/lib/text";

// Customers get no emails, so the restaurant gives out the new password itself.
export default function ForgotPasswordPage() {
  const settings = useList("/settings").items;

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-4 px-4 py-10">
      <Card title="Forgot your password?" text="The restaurant can give you a new one.">
        <ol className="mb-5 list-decimal space-y-1.5 pl-5 text-sm text-ink/80">
          <li>{t("Contact us and tell us the email of your account.")}</li>
          <li>{t("We give you a new password.")}</li>
          <li>{t("Log in and change it on your profile page.")}</li>
        </ol>
        <ContactList settings={settings} />
      </Card>
      <div className="flex justify-center gap-5 text-sm font-semibold text-coral">
        <Link href="/contact">{t("Send a message")}</Link>
        <Link href="/login">{t("Back to login")}</Link>
      </div>
    </main>
  );
}
