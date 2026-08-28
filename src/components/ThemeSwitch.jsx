import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext.jsx";

/** Sliding light/dark switch: Sun and Moon flank a knob that travels on toggle. */
export default function ThemeSwitch({ className = "" }) {
  const { dark, toggleDark } = useTheme();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      onClick={toggleDark}
      className={`relative inline-flex items-center w-16 h-9 shrink-0 rounded-full border border-black/10 dark:border-white/15 bg-cream dark:bg-navy px-2 transition-colors duration-300 ${className}`}
    >
      <Sun size={14} className="text-gold shrink-0" aria-hidden="true" />
      <Moon size={14} className="text-navy/40 dark:text-cream/70 shrink-0 ml-auto" aria-hidden="true" />
      <span
        className="absolute top-1 left-1 w-7 h-7 rounded-full bg-white dark:bg-navydark shadow-soft flex items-center justify-center transition-transform duration-300 ease-out"
        style={{ transform: dark ? "translateX(26px)" : "translateX(0)" }}
      >
        {dark ? <Moon size={13} className="text-cream" /> : <Sun size={13} className="text-crimson" />}
      </span>
    </button>
  );
}
