export default function CalendarDay({
  dayNumber,
  inCurrentMonth,
  isSelected,
  isToday,
  dots,
  specialLabel,
  specialRing,
  onSelect,
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={!inCurrentMonth}
      aria-current={isToday ? "date" : undefined}
      aria-pressed={inCurrentMonth ? isSelected : undefined}
      className={`relative flex flex-col items-center justify-start gap-1 py-2 sm:py-3 min-h-[3.5rem] sm:min-h-[5rem] rounded-lg transition-colors ${
        specialRing ? specialRing : ""
      } ${inCurrentMonth ? "hoverable:bg-cream dark:hoverable:bg-white/5" : "opacity-35 cursor-default"}`}
    >
      <span
        className={`flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full text-sm sm:text-base transition-colors ${
          isSelected
            ? "bg-crimson text-white font-bold"
            : isToday
              ? "ring-2 ring-crimson/50 text-navy dark:text-cream font-semibold"
              : "text-navy dark:text-cream font-medium"
        }`}
      >
        {dayNumber}
      </span>

      {dots.length > 0 && (
        <span className="flex items-center gap-1 flex-wrap justify-center px-0.5">
          {dots.map((dotClass, i) => (
            <span key={i} className={`w-1.5 h-1.5 rounded-full ${dotClass}`} aria-hidden="true" />
          ))}
        </span>
      )}

      {specialLabel && (
        <span className="hidden sm:block text-[9px] leading-tight text-andeanpurple dark:text-andeanpurple font-medium text-center px-1">
          {specialLabel}
        </span>
      )}
    </button>
  );
}
