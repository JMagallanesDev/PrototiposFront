import { EVENT_CATEGORIES } from "../data/events.js";

const ALL_CHIPS = [{ key: "todos", label: "Todos" }, ...Object.values(EVENT_CATEGORIES)];

/** Category chips with a leading color dot; "Todos" filled red, others outline. */
export default function EventCategoryFilters({ active, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Filtrar eventos por categoría"
      className="flex items-center gap-2.5 overflow-x-auto scroll-smooth snap-x snap-mandatory sm:flex-wrap sm:overflow-visible pb-1 -mx-1 px-1"
    >
      {ALL_CHIPS.map((chip) => {
        const isActive = active === chip.key;
        const isAll = chip.key === "todos";
        return (
          <button
            key={chip.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(chip.key)}
            className={`shrink-0 snap-start inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium border whitespace-nowrap transition-colors ${
              isActive
                ? "bg-crimson border-crimson text-white"
                : "bg-white dark:bg-navydark/60 border-black/10 dark:border-white/10 text-navy dark:text-cream hoverable:border-crimson/50"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${isAll ? "bg-white" : chip.dot}`}
              aria-hidden="true"
            />
            {chip.label}
          </button>
        );
      })}
    </div>
  );
}
