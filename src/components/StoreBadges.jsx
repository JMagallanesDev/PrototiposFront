function AppleLogo(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.36-1.94 2.72-3.43 2.75-1.454.03-1.92-.85-3.577-.85-1.66 0-2.164.83-3.552.88-1.44.05-2.53-1.47-3.494-2.83-1.89-2.75-3.35-7.75-1.4-11.13.968-1.68 2.71-2.75 4.6-2.78 1.4-.03 2.72.94 3.577.94.85 0 2.46-1.16 4.15-.99.71.03 2.69.29 3.97 2.17-.1.06-2.37 1.38-2.35 4.12.03 3.27 2.87 4.36 2.9 4.38z" />
    </svg>
  );
}

function GooglePlayLogo(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M4.3 2.3c-.3.3-.5.7-.5 1.2v17c0 .5.2.9.5 1.2l.1.1L14.5 12 4.4 2.2l-.1.1z" fill="#00D2B8" />
      <path d="M17.9 15.4 14.5 12l3.4-3.4 4.05 2.34c1.15.67 1.15 1.76 0 2.43z" fill="#F7C11A" />
      <path d="M17.9 15.4 14.5 12 4.4 21.8c.4.4 1.05.45 1.78.05z" fill="#EE3E4E" />
      <path d="M17.9 8.6 6.18 2.15c-.73-.4-1.38-.35-1.78.05L14.5 12z" fill="#3DC584" />
    </svg>
  );
}

const DEFAULT_STORES = [
  { id: "ios", label: "App Store", caption: "Próximamente en", Logo: AppleLogo },
  { id: "android", label: "Google Play", caption: "Próximamente en", Logo: GooglePlayLogo },
];

/** Static "coming soon" badges, not links — styled like real store badges. */
export default function StoreBadges({ stores = DEFAULT_STORES }) {
  return (
    <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3">
      {stores.map(({ id, label, caption, Logo }) => (
        <div
          key={id}
          role="img"
          aria-label={`${caption} ${label}`}
          className="flex items-center gap-2.5 bg-black/40 border border-footertext/15 rounded-xl px-4 py-2.5 w-fit"
        >
          <Logo className="w-6 h-6 text-footertext shrink-0" />
          <div className="leading-tight">
            <div className="text-[10px] text-footermuted">{caption}</div>
            <div className="text-sm font-semibold text-footertext">{label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
