import { t } from "@/lib/text";

// A white table that scrolls sideways on small screens
export default function Table({ columns, children }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white shadow-sm">
      <table className="w-full min-w-[40rem] text-left text-sm">
        <thead className="border-b border-ink/10 bg-sand/20 text-xs uppercase tracking-wide text-ink/60">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-bold">
                {t(column)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/10 [&_td]:px-4 [&_td]:py-3 [&_td]:align-middle">
          {children}
        </tbody>
      </table>
    </div>
  );
}
