/**
 * Brand mark: a stylized Peru silhouette in crimson, topped with a small
 * white cathedral glyph and a golden Andean sun, plus the two-line wordmark.
 *
 * `variant="light"` (default) is for light backgrounds like the navbar.
 * `variant="dark"` swaps the wordmark to light-on-dark for the footer.
 * `tagline` renders a small muted line under the wordmark when provided.
 */
export default function Logo({ className = "", variant = "light", tagline }) {
  const isDark = variant === "dark";
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width="44"
        height="44"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Stylized country silhouette */}
        <path
          d="M35 8c4-3 9-2 12 1 2 2 3 5 6 6 4 1 8-1 11 2 3 3 2 8 5 11 3 3 8 2 10 6 2 4-1 8-4 10-2 2-5 2-6 5-1 3 2 6 0 9-2 3-6 2-8 5-2 3 1 7-2 9-3 2-7-1-10 1-3 2-2 6-5 8-3 2-7 0-10-2-2-1-3-4-6-4-3 0-6 3-9 1-3-2-2-6-4-8-2-2-6-1-8-4-2-3 1-6-1-9-1-2-4-3-4-6 0-3 3-4 4-7 1-3-1-6 1-9 2-3 6-2 8-5 1-2 0-5 2-7 2-2 5-1 7-3 2-2 1-6 3-8 2-2 5-1 7-3z"
          fill="#A5182B"
        />
        {/* Small cathedral glyph */}
        <g transform="translate(38 34)">
          <rect x="2" y="18" width="20" height="16" rx="1" fill="#FDFBF6" />
          <rect x="0" y="30" width="24" height="4" rx="1" fill="#FDFBF6" />
          <rect x="8" y="8" width="8" height="10" fill="#FDFBF6" />
          <path d="M8 8 L12 2 L16 8 Z" fill="#FDFBF6" />
          <circle cx="12" cy="0" r="1.4" fill="#FDFBF6" />
          <rect x="1" y="12" width="4" height="6" fill="#FDFBF6" />
          <rect x="19" y="12" width="4" height="6" fill="#FDFBF6" />
        </g>
        {/* Andean sun */}
        <g transform="translate(50 10)">
          <circle r="6" fill="#C9A24B" />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * Math.PI) / 4;
            const x1 = Math.cos(angle) * 9;
            const y1 = Math.sin(angle) * 9;
            const x2 = Math.cos(angle) * 13;
            const y2 = Math.sin(angle) * 13;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#C9A24B"
                strokeWidth="2"
                strokeLinecap="round"
              />
            );
          })}
        </g>
      </svg>

      <div className="leading-none select-none">
        <div
          className={`font-serif font-bold tracking-wide text-xl sm:text-2xl ${
            isDark ? "text-footertext" : "text-navy dark:text-cream"
          }`}
        >
          YACHAY
        </div>
        <div
          className={`font-sans font-semibold tracking-[0.2em] text-[10px] sm:text-xs -mt-0.5 ${
            isDark ? "text-gold" : "text-crimson"
          }`}
        >
          AYACUCHO
        </div>
        {tagline && (
          <div className="font-sans text-[10px] sm:text-[11px] text-graytext dark:text-cream/50 mt-1">
            {tagline}
          </div>
        )}
      </div>
    </div>
  );
}
