import { ChevronLeft, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export default function CalendarHeader({ month, onPrev, onNext }) {
  const label = format(month, "MMMM yyyy", { locale: es });
  const capitalized = label.charAt(0).toUpperCase() + label.slice(1);

  return (
    <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5">
      <button
        type="button"
        onClick={onPrev}
        aria-label="Mes anterior"
        className="w-10 h-10 flex items-center justify-center rounded-full border border-black/10 dark:border-white/15 text-navy dark:text-cream hoverable:border-crimson hoverable:text-crimson transition-colors"
      >
        <ChevronLeft size={18} />
      </button>
      <h2 className="font-serif font-bold text-navy dark:text-cream text-[clamp(1.3rem,3vw,1.75rem)]">
        {capitalized}
      </h2>
      <button
        type="button"
        onClick={onNext}
        aria-label="Mes siguiente"
        className="w-10 h-10 flex items-center justify-center rounded-full border border-black/10 dark:border-white/15 text-navy dark:text-cream hoverable:border-crimson hoverable:text-crimson transition-colors"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}
