import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { t } from "@/lib/text";

export default function SearchBox({ value, onChange, label }) {
  return (
    <div className="relative w-full sm:max-w-xs">
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink/50" />
      <Input
        type="search"
        aria-label={t(label)}
        placeholder={`${t(label)}...`}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="bg-white pl-9"
      />
    </div>
  );
}
