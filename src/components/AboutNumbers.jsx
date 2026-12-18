"use client";

import { t } from "@/lib/text";
import { useList } from "@/lib/useList";

const numbers = [
  { field: "yearsExperience", label: "Years Experience" },
  { field: "happyCustomers", label: "Happy Customers" },
];

// "10+ Years Experience". Only the numbers an admin filled in are shown.
export default function AboutNumbers() {
  const settings = useList("/settings").items;
  const filled = numbers.filter(({ field }) => settings[field]);
  if (filled.length === 0) return null;

  return (
    <ul className="flex gap-10 pt-2">
      {filled.map(({ field, label }) => (
        <li key={field}>
          <p className="text-3xl font-extrabold text-coral">{settings[field]}</p>
          <p className="text-sm text-ink/70">{t(label)}</p>
        </li>
      ))}
    </ul>
  );
}
