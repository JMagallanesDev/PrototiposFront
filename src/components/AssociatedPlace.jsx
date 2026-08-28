import { ChevronRight } from "lucide-react";

export default function AssociatedPlace({ place, onOpenPlace }) {
  return (
    <div className="bg-white dark:bg-navydark/50 rounded-2xl shadow-soft p-5">
      <h3 className="font-serif font-semibold text-navy dark:text-cream text-lg mb-4">Lugar asociado</h3>

      <div className="rounded-xl overflow-hidden aspect-[16/10] mb-3">
        <img src={place.image} alt={place.name} loading="lazy" className="w-full h-full object-cover" />
      </div>

      <div className="flex items-center gap-2 mb-4">
        <span className="font-serif font-semibold text-navy dark:text-cream">{place.name}</span>
        <span className="inline-flex items-center bg-cream dark:bg-white/10 text-graytext dark:text-cream/60 text-xs font-medium px-2.5 py-0.5 rounded-full">
          {place.categoryLabel}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onOpenPlace?.(place)}
        className="w-full inline-flex items-center justify-center gap-1.5 border border-crimson text-crimson font-semibold text-sm px-4 py-2.5 rounded-xl hoverable:bg-crimson hoverable:text-white transition-colors"
      >
        Ver lugar
        <ChevronRight size={15} />
      </button>
    </div>
  );
}
