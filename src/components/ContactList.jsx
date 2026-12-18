import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { formatTime } from "@/lib/format";
import { t } from "@/lib/text";

// Phone, email, address and hours from the dashboard settings. Empty ones are
// left out.
export default function ContactList({ settings }) {
  const { phone, email, address, openingTime, closingTime } = settings;
  const rows = [
    { icon: MapPin, label: "Address", text: address },
    { icon: Phone, label: "Phone", text: phone, href: `tel:${phone}` },
    { icon: Mail, label: "Email", text: email, href: `mailto:${email}` },
    {
      icon: Clock,
      label: "Opening hours",
      text: openingTime && `${formatTime(openingTime)} – ${formatTime(closingTime)}`,
    },
  ].filter((row) => row.text);

  return (
    <ul className="space-y-3 text-sm text-ink/70">
      {rows.map(({ icon: Icon, label, text, href }) => (
        <li key={label} className="flex items-start gap-2.5">
          <Icon aria-label={t(label)} className="mt-0.5 size-4 shrink-0 text-coral" />
          {href ? (
            <a href={href} className="min-w-0 break-words hover:text-coral">
              {text}
            </a>
          ) : (
            <span className="min-w-0 break-words">{text}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
