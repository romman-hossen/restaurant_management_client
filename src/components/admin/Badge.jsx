import { t } from "@/lib/text";

const colors = {
  unpaid: "bg-sand/60 text-ink",
  paid: "bg-sage/25 text-ink",
  failed: "bg-coral/15 text-coral",
  refunded: "bg-coral/15 text-coral",
  pending: "bg-sand/60 text-ink",
  confirmed: "bg-ink/10 text-ink",
  preparing: "bg-ink/10 text-ink",
  ready: "bg-sage/25 text-ink",
  completed: "bg-sage/40 text-ink",
  cancelled: "bg-coral/15 text-coral",
  active: "bg-sage/40 text-ink",
  unavailable: "bg-coral/15 text-coral",
  available: "bg-sage/40 text-ink",
};

export default function Badge({ value }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${colors[value] ?? "bg-ink/10 text-ink"}`}
    >
      {t(value)}
    </span>
  );
}
