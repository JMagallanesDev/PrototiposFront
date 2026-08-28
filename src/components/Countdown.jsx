import { useEffect, useState } from "react";

function getTimeLeft(targetDate) {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) return null;

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const UNITS = [
  { key: "days", label: "DÍAS" },
  { key: "hours", label: "HORAS" },
  { key: "minutes", label: "MIN" },
  { key: "seconds", label: "SEG" },
];

/** Live countdown to `targetDate`, ticking every second, cleaned up on unmount. */
export default function Countdown({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetDate));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (!timeLeft) {
    return (
      <div className="inline-flex items-center rounded-2xl bg-white/10 border border-gold/30 px-6 py-4">
        <span className="font-serif text-xl sm:text-2xl text-cream">¡Ya comenzó!</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5 sm:gap-2" role="timer" aria-live="polite">
      {UNITS.map((unit, i) => (
        <div key={unit.key} className="flex items-center gap-1.5 sm:gap-2">
          <div className="flex flex-col items-center justify-center bg-white/15 rounded-xl px-3 py-2.5 sm:px-4 sm:py-3 min-w-[3.6rem] sm:min-w-[4.2rem]">
            <span className="font-serif font-bold text-white text-[clamp(1.4rem,4vw,2rem)] leading-none tabular-nums">
              {String(timeLeft[unit.key]).padStart(2, "0")}
            </span>
            <span className="text-[10px] sm:text-xs font-semibold tracking-wider text-cream/70 mt-1.5">
              {unit.label}
            </span>
          </div>
          {i < UNITS.length - 1 && <span className="text-gold text-xl font-bold pb-4 hidden sm:block">·</span>}
        </div>
      ))}
    </div>
  );
}
