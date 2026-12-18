import { t } from "@/lib/text";

// The heading of a dashboard page, with its buttons on the right
export default function PageTitle({ title, text, children }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl font-extrabold text-ink">{t(title)}</h1>
        {text && <p className="text-sm text-ink/60">{t(text)}</p>}
      </div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
