/** Horizontal category chips; scrolls with snap on narrow screens. */
export default function CategoryFilters({ categories, active, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Filtrar lugares por categoría"
      className="flex items-center gap-2.5 overflow-x-auto scroll-smooth snap-x snap-mandatory sm:snap-none sm:flex-wrap sm:overflow-visible pb-1 -mx-1 px-1"
    >
      {categories.map((cat) => {
        const Icon = cat.icon;
        const isActive = active === cat.key;
        return (
          <button
            key={cat.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat.key)}
            className={`shrink-0 snap-start inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium border whitespace-nowrap transition-colors ${
              isActive
                ? "bg-crimson border-crimson text-white"
                : "bg-white dark:bg-navydark/60 border-black/10 dark:border-white/10 text-navy dark:text-cream hoverable:border-crimson/50"
            }`}
          >
            <Icon size={16} aria-hidden="true" />
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
