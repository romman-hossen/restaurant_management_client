import { t } from "@/lib/text";

// A row of numbers. While loading, a value is undefined and shows as "–".
export default function StatCards({ cards }) {
  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map(({ label, value, note, icon: Icon }) => (
        <li key={label} className="rounded-2xl border border-ink/10 bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs font-semibold text-ink/70">{t(label)}</p>
            {Icon && <Icon className="size-4 shrink-0 text-coral" />}
          </div>
          <p className="mt-2 text-2xl font-extrabold text-ink">{value ?? "–"}</p>
          {note && <p className="text-xs text-ink/60">{t(note)}</p>}
        </li>
      ))}
    </ul>
  );
}
