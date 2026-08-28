import { forwardRef } from "react";
import { motion } from "framer-motion";
import { Clock, MapPin, ChevronRight } from "lucide-react";
import { EVENT_CATEGORIES } from "../data/events.js";

const MONTH_ABBR = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

// forwardRef: AnimatePresence (mode="popLayout") in EventList attaches a
// ref to its direct children to measure them during exit animations.
const EventRow = forwardRef(function EventRow({ event, onOpen }, ref) {
  const meta = EVENT_CATEGORIES[event.category];
  const [, month, day] = event.date.split("-").map(Number);

  return (
    <motion.a
      ref={ref}
      layout
      variants={item}
      exit={{ opacity: 0, y: -12 }}
      href={`#evento-${event.id}`}
      onClick={(e) => {
        e.preventDefault();
        onOpen?.();
      }}
      whileHover={{ x: 4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`flex items-center gap-4 sm:gap-5 bg-white dark:bg-navydark/50 rounded-2xl shadow-soft pl-0 pr-4 sm:pr-5 py-4 border-l-4 ${meta.border} hoverable:shadow-[0_16px_35px_-15px_rgba(27,42,74,0.25)] transition-shadow`}
    >
      <div className="flex flex-col items-center justify-center w-14 sm:w-16 shrink-0 pl-3 sm:pl-4">
        <span className="font-serif font-bold text-navy dark:text-cream text-2xl sm:text-3xl leading-none">{day}</span>
        <span className="text-[10px] sm:text-xs font-semibold tracking-wide text-graytext dark:text-cream/50 mt-1">
          {MONTH_ABBR[month - 1]}
        </span>
      </div>

      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0">
        <img src={event.image} alt="" aria-hidden="true" loading="lazy" className="w-full h-full object-cover" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-serif font-semibold text-navy dark:text-cream text-base sm:text-lg leading-snug">
            {event.title}
          </h3>
          <span className={`inline-flex items-center ${meta.bg} ${meta.text} text-xs font-semibold px-2.5 py-0.5 rounded-full`}>
            {meta.label}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-graytext dark:text-cream/50 mt-1.5">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={13} aria-hidden="true" />
            {event.time}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={13} aria-hidden="true" />
            {event.location}
          </span>
        </div>
      </div>

      <ChevronRight size={18} className="text-graytext/50 dark:text-cream/30 shrink-0" aria-hidden="true" />
    </motion.a>
  );
});

export default EventRow;
