import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { addMonths, subMonths, isSameMonth, isSameDay, parseISO } from "date-fns";
import EventCategoryFilters from "../components/EventCategoryFilters.jsx";
import Calendar from "../components/Calendar.jsx";
import EventList from "../components/EventList.jsx";
import { EVENTS, SPECIAL_RANGES } from "../data/events.js";

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

// The example data lives in April 2025 (matching the design reference), so
// that's the month shown by default rather than the visitor's real "today".
const DEFAULT_MONTH = new Date(2025, 3, 1);
const DEFAULT_SELECTED_DAY = new Date(2025, 3, 13);

export default function AgendaPage({ onOpenEvent }) {
  const [month, setMonth] = useState(DEFAULT_MONTH);
  const [category, setCategory] = useState("todos");
  const [selectedDate, setSelectedDate] = useState(DEFAULT_SELECTED_DAY);
  const [dayFilter, setDayFilter] = useState(null);

  // Changing month clears any active day filter so the full month shows.
  useEffect(() => {
    setDayFilter(null);
  }, [month]);

  function handleSelectDay(day) {
    setSelectedDate(day);
    setDayFilter((prev) => (prev && isSameDay(prev, day) ? null : day));
  }

  const monthEvents = useMemo(() => {
    return EVENTS.filter((event) => {
      const eventDate = parseISO(event.date);
      const matchesMonth = isSameMonth(eventDate, month);
      const matchesCategory = category === "todos" || event.category === category;
      const matchesDay = !dayFilter || isSameDay(eventDate, dayFilter);
      return matchesMonth && matchesCategory && matchesDay;
    }).sort((a, b) => a.date.localeCompare(b.date));
  }, [month, category, dayFilter]);

  return (
    <main className="relative bg-cream dark:bg-navydark min-h-screen overflow-hidden pt-24 sm:pt-28 pb-20 transition-colors duration-300">
      {/* Marca de agua andina en los bordes laterales */}
      <svg
        aria-hidden="true"
        className="absolute left-0 top-0 h-full w-20 sm:w-28 opacity-[0.06] dark:opacity-[0.04] pointer-events-none"
        viewBox="0 0 100 800"
        preserveAspectRatio="xMinYMin slice"
      >
        <defs>
          <pattern id="agenda-page-greca" width="50" height="50" patternUnits="userSpaceOnUse">
            <path
              d="M0 25 L12.5 12.5 L25 25 L12.5 37.5 Z M25 25 L37.5 12.5 L50 25 L37.5 37.5 Z"
              fill="none"
              stroke="#1B2A4A"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="100" height="800" fill="url(#agenda-page-greca)" />
      </svg>
      <svg
        aria-hidden="true"
        className="absolute right-0 top-0 h-full w-20 sm:w-28 opacity-[0.06] dark:opacity-[0.04] pointer-events-none"
        viewBox="0 0 100 800"
        preserveAspectRatio="xMaxYMin slice"
      >
        <rect width="100" height="800" fill="url(#agenda-page-greca)" />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-6 sm:gap-8">
        <motion.div variants={item} initial="hidden" animate="visible">
          <h1 className="font-serif font-bold text-navy dark:text-cream text-[clamp(2rem,5vw,2.75rem)] leading-tight">
            Agenda cultural
          </h1>
          <p className="text-graytext dark:text-cream/60 text-base sm:text-lg mt-2">
            Vive las festividades y eventos de Ayacucho.
          </p>
        </motion.div>

        <motion.div variants={item} initial="hidden" animate="visible" transition={{ delay: 0.08 }}>
          <EventCategoryFilters active={category} onChange={setCategory} />
        </motion.div>

        <motion.div variants={item} initial="hidden" animate="visible" transition={{ delay: 0.16 }}>
          <Calendar
            month={month}
            onPrevMonth={() => setMonth((m) => subMonths(m, 1))}
            onNextMonth={() => setMonth((m) => addMonths(m, 1))}
            events={EVENTS}
            specialRanges={SPECIAL_RANGES}
            activeCategory={category}
            selectedDate={selectedDate}
            onSelectDate={handleSelectDay}
          />
        </motion.div>

        <motion.div variants={item} initial="hidden" animate="visible" transition={{ delay: 0.24 }}>
          <EventList month={month} events={monthEvents} onOpenEvent={onOpenEvent} />
        </motion.div>
      </div>
    </main>
  );
}
