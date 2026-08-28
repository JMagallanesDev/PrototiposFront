import { Facebook, Instagram, Youtube } from "lucide-react";

/** lucide-react has no TikTok glyph, so it's hand-drawn as an inline SVG. */
function TikTokIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.6 5.82c-.94-.83-1.5-2-1.62-3.32h-3.02v13.9c0 1.5-1.22 2.72-2.72 2.72a2.72 2.72 0 1 1 0-5.44c.28 0 .55.04.8.12V10.7a5.75 5.75 0 0 0-.8-.06 5.76 5.76 0 1 0 5.76 5.76V8.9a8.72 8.72 0 0 0 4.92 1.52V7.4a5.4 5.4 0 0 1-3.32-1.58z" />
    </svg>
  );
}

const DEFAULT_SOCIALS = [
  { label: "Facebook", href: "#", icon: Facebook },
  { label: "Instagram", href: "#", icon: Instagram },
  { label: "YouTube", href: "#", icon: Youtube },
  { label: "TikTok", href: "#", icon: TikTokIcon },
];

export default function SocialIcons({ socials = DEFAULT_SOCIALS }) {
  return (
    <ul className="flex items-center gap-3">
      {socials.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            className="flex items-center justify-center w-11 h-11 rounded-full border border-footertext/15 text-footertext hoverable:text-gold hoverable:border-gold/50 transition-colors"
          >
            <Icon size={18} />
          </a>
        </li>
      ))}
    </ul>
  );
}
