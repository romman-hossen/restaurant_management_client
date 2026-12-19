import { t } from "@/lib/text";

// The "loading / error / nothing here" line shown above a list.
export default function ListState({ loading, error, empty, emptyText }) {
  if (loading) return <p className="text-sm text-ink/60">{t("Loading...")}</p>;
  if (error) return <p role="alert" className="text-sm font-medium text-coral">{t(error)}</p>;
  if (empty) return <p className="text-sm text-ink/60">{t(emptyText)}</p>;
  return null;
}
