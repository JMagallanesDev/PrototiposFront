import { useMemo } from "react";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday as isTodayFn,
  format,
} from "date-fns";
import CalendarHeader from "./CalendarHeader.jsx";
import CalendarDay from "./CalendarDay.jsx";
import { EVENT_CATEGORIES } from "../data/events.js";

const WEEKDAY_LABELS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

export default function Calendar({ month, onPrevMonth, onNextMonth, events, specialRanges, activeCategory, selectedDate, onSelectDate }) {
  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(month), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(month), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [month]);

  // date string -> array of dot classes, filtered by the active category chip.
  const dotsByDate = useMemo(() => {
    const map = {};
    for (const event of events) {
      if (activeCategory !== "todos" && event.category !== activeCategory) continue;
      const meta = EVENT_CATEGORIES[event.category];
      if (!meta) continue;
      (map[event.date] ??= []).push(meta.dot);
    }
    return map;
  }, [events, activeCategory]);

  // date string -> { label, ring } for multi-day range highlights (e.g. Semana Santa).
  const specialByDate = useMemo(() => {
    const map = {};
    for (const range of specialRanges) {
      if (activeCategory !== "todos" && range.category !== activeCategory) continue;
      const meta = EVENT_CATEGORIES[range.category];
      for (const [date, label] of Object.entries(range.days)) {
        map[date] = { label, ring: meta?.ring };
      }
    }
    return map;
  }, [specialRanges, activeCategory]);

  return (
    <div className="bg-white dark:bg-navydark/50 rounded-2xl shadow-soft overflow-hidden">
      <CalendarHeader month={month} onPrev={onPrevMonth} onNext={onNextMonth} />

      <div
        role="row"
        className="grid grid-cols-7 border-t border-black/5 dark:border-white/10 text-center text-xs sm:text-sm font-semibold text-graytext dark:text-cream/50 py-2.5"
      >
        {WEEKDAY_LABELS.map((d) => (
          <span key={d} role="columnheader">
            {d}
          </span>
        ))}
      </div>

      <div role="grid" aria-label="Calendario de eventos" className="grid grid-cols-7 gap-y-1 px-1.5 sm:px-2.5 pb-3">
        {days.map((day) => {
          const key = format(day, "yyyy-MM-dd");
          const special = specialByDate[key];
          return (
            <div key={key} role="gridcell">
              <CalendarDay
                dayNumber={day.getDate()}
                inCurrentMonth={isSameMonth(day, month)}
                isSelected={selectedDate ? isSameDay(day, selectedDate) : false}
                isToday={isTodayFn(day)}
                dots={dotsByDate[key] ?? []}
                specialLabel={special?.label}
                specialRing={special?.ring}
                onSelect={() => onSelectDate(day)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
