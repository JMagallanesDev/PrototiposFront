const DAY_LABELS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

export default function Schedule({ schedule, open }) {
  const today = DAY_LABELS[new Date().getDay()];

  return (
    <div className="bg-white dark:bg-navydark/50 rounded-2xl shadow-soft p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-serif font-semibold text-navy dark:text-cream text-lg">Horarios</h3>
        {open && (
          <span className="inline-flex items-center gap-1.5 bg-andeangreen/10 text-andeangreen text-xs font-medium px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-andeangreen" aria-hidden="true" />
            Abierto ahora
          </span>
        )}
      </div>
      <ul className="flex flex-col divide-y divide-black/5 dark:divide-white/10">
        {schedule.map((row) => {
          const isToday = row.day === today;
          return (
            <li
              key={row.day}
              className={`flex items-center justify-between gap-3 py-2.5 px-2 -mx-2 rounded-lg text-sm ${
                isToday ? "bg-crimson/5 font-semibold text-crimson" : "text-graytext dark:text-cream/70"
              }`}
            >
              <span className={isToday ? "" : "text-navy dark:text-cream"}>{row.day}</span>
              <span>{row.hours}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
