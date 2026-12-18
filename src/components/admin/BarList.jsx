import { t } from "@/lib/text";

// One bar per row. The number at the end is exact, the bar only compares.
export default function BarList({ rows }) {
  const max = Math.max(1, ...rows.map((row) => row.count));

  return (
    <ul className="space-y-2.5 text-sm text-ink">
      {rows.map(({ name, count }) => (
        <li key={name} className="grid grid-cols-[7rem_1fr] items-center gap-3">
          <span className="truncate capitalize" title={t(name)}>
            {t(name)}
          </span>
          <span className="flex items-center gap-2">
            {count > 0 && (
              <span
                className="h-4 rounded-r bg-coral"
                style={{ width: `calc((100% - 2.5rem) * ${count / max})` }}
              />
            )}
            <span className="font-semibold tabular-nums">{count}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
