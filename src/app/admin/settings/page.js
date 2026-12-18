"use client";

import PageTitle from "@/components/admin/PageTitle";
import SettingsForm from "@/components/admin/SettingsForm";
import ListState from "@/components/ListState";
import { useList } from "@/lib/useList";

export default function AdminSettingsPage() {
  const { items: settings, loading, error } = useList("/settings");

  return (
    <>
      <PageTitle title="Settings" text="Your restaurant and the dashboard" />
      <ListState loading={loading} error={error} />
      {!loading && !error && <SettingsForm settings={settings} />}
    </>
  );
}
