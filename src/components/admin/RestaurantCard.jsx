"use client";

import Link from "next/link";
import Card from "@/components/Card";
import ContactList from "@/components/ContactList";
import { Button } from "@/components/ui/button";
import { t } from "@/lib/text";
import { useList } from "@/lib/useList";

// The restaurant's own details on the admin profile
export default function RestaurantCard() {
  const { name, ...contact } = useList("/settings").items;

  return (
    <Card title="Restaurant information" text="You can change these in Settings">
      {name && <p className="mb-3 font-bold text-ink">{name}</p>}
      <ContactList settings={contact} />
      <Button size="sm" variant="outline" className="mt-4" asChild>
        <Link href="/admin/settings">{t("Open settings")}</Link>
      </Button>
    </Card>
  );
}
