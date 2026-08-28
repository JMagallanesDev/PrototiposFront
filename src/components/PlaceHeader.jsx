import StarRating from "./StarRating.jsx";

export default function PlaceHeader({ place, contentLang, onChangeContentLang }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-serif font-bold text-navy dark:text-cream text-[clamp(1.8rem,4vw,2.5rem)] leading-tight">
          {place.name}
        </h1>

        <div className="inline-flex rounded-full border border-black/10 dark:border-white/15 overflow-hidden shrink-0">
          {["ES", "EN"].map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => onChangeContentLang(code)}
              aria-pressed={contentLang === code}
              className={`px-3 py-1.5 text-xs font-semibold transition-colors ${
                contentLang === code
                  ? "bg-crimson text-white"
                  : "bg-white dark:bg-navydark/60 text-navy dark:text-cream hoverable:text-crimson"
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {place.open && (
          <span className="inline-flex items-center gap-1.5 bg-andeangreen/10 text-andeangreen text-xs font-medium px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-andeangreen" aria-hidden="true" />
            Abierto ahora
          </span>
        )}
        <span className="inline-flex items-center bg-crimson text-white text-xs font-semibold px-2.5 py-1 rounded-full">
          {place.categoryLabel}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <StarRating value={place.rating} size={14} />
          <span className="text-sm font-bold text-navy dark:text-cream">{place.rating}</span>
          <span className="text-sm text-graytext dark:text-cream/50">({place.reviewsCount} opiniones)</span>
        </span>
      </div>
    </div>
  );
}
