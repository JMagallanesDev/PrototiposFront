import { Calendar } from "lucide-react";
import { EVENT_CATEGORIES } from "../data/events.js";

export default function EventDetailHeader({ title, category, dateRangeLabel, contentLang, onChangeContentLang }) {
  const meta = EVENT_CATEGORIES[category];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-serif font-bold text-navy dark:text-cream text-[clamp(1.8rem,4vw,2.5rem)] leading-tight">
          {title}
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

      <div className="flex flex-wrap items-center gap-3">
        <span className={`inline-flex items-center ${meta.bg} ${meta.text} text-xs font-semibold px-3 py-1 rounded-full`}>
          {meta.label}
        </span>
        <span className="inline-flex items-center gap-1.5 text-sm text-graytext dark:text-cream/60">
          <Calendar size={15} aria-hidden="true" />
          {dateRangeLabel}
        </span>
      </div>
    </div>
  );
}
