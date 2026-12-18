import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { t } from "@/lib/text";

const socials = [
  { field: "facebook", label: "Facebook", icon: FaFacebookF },
  { field: "instagram", label: "Instagram", icon: FaInstagram },
  { field: "x", label: "X", icon: FaXTwitter },
];

// Only the links an admin filled in on the Settings page are shown
export default function SocialLinks({ settings, title }) {
  const links = socials.filter(({ field }) => settings[field]);
  if (links.length === 0) return null;

  return (
    <div className="mt-5 space-y-3">
      {title && <h3 className="text-sm font-bold text-ink">{t(title)}</h3>}
      <div className="flex items-center gap-2">
        {links.map(({ field, label, icon: Icon }) => (
          <a
            key={field}
            href={settings[field]}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="flex size-9 items-center justify-center rounded-full bg-ink text-cream transition-colors hover:bg-coral"
          >
            <Icon className="size-4" />
          </a>
        ))}
      </div>
    </div>
  );
}
