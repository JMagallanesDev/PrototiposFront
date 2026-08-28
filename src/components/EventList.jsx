import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import EventRow from "./EventRow.jsx";

const PAGE_SIZE = 5;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

export default function EventList({ month, events, onOpenEvent }) {
  const [expanded, setExpanded] = useState(false);

  // Collapse back to the short list whenever the filtered set changes.
  useEffect(() => {
    setExpanded(false);
  }, [month, events]);

  const monthLabel = format(month, "MMMM", { locale: es });
  const visible = expanded ? events : events.slice(0, PAGE_SIZE);

  return (
    <section aria-labelledby="eventos-heading">
      <h2
        id="eventos-heading"
        className="font-serif font-bold text-navy dark:text-cream text-[clamp(1.4rem,3vw,1.9rem)] mb-5"
      >
        Eventos de {monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1)}
      </h2>

      {events.length === 0 ? (
        <p className="text-graytext dark:text-cream/60 text-center py-10">
          No hay eventos para este mes con los filtros seleccionados.
        </p>
      ) : (
        <motion.div variants={container} initial="hidden" animate="visible" className="flex flex-col gap-3 sm:gap-4">
          <AnimatePresence mode="popLayout">
            {visible.map((event) => (
              <EventRow key={event.id} event={event} onOpen={() => onOpenEvent?.(event)} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {!expanded && events.length > PAGE_SIZE && (
        <div className="flex justify-center mt-7">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="inline-flex items-center gap-2 border border-crimson text-crimson font-semibold text-sm px-5 py-2.5 rounded-xl hoverable:bg-crimson hoverable:text-white transition-colors"
          >
            <CalendarDays size={16} />
            Ver más eventos
          </button>
        </div>
      )}
    </section>
  );
}
