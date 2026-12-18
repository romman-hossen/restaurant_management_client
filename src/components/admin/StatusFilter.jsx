import { t } from "@/lib/text";

// The "All status" list above a table
export default function StatusFilter({ value, onChange, options }) {
  return (
    <select
      aria-label={t("Status")}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-9 rounded-lg border border-input bg-white px-2 text-sm capitalize"
    >
      <option value="">{t("All status")}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {t(option)}
        </option>
      ))}
    </select>
  );
}
