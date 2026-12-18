import { t } from "@/lib/text";

// A white box with a title
export default function Card({ title, text, children }) {
  return (
    <section className="min-w-0 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold text-ink">{t(title)}</h2>
      {text && <p className="text-xs text-ink/60">{t(text)}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}
