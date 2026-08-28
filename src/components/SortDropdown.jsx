import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const OPTIONS = [
  { key: "relevancia", label: "Relevancia" },
  { key: "rating", label: "Mejor valorados" },
  { key: "distance", label: "Más cercanos" },
  { key: "price", label: "Precio" },
];

export default function SortDropdown({ value, onChange, options = OPTIONS }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = options.find((o) => o.key === value) ?? options[0];

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative w-full sm:w-auto" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="w-full sm:w-auto flex items-center justify-between gap-2.5 bg-white dark:bg-navydark/60 border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-navy dark:text-cream"
      >
        <span className="text-graytext dark:text-cream/50">Ordenar por:</span>
        <span className="font-semibold">{current.label}</span>
        <ChevronDown size={15} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <motion.ul
          role="listbox"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="absolute z-20 top-full mt-2 left-0 right-0 sm:left-auto sm:right-0 sm:w-52 bg-white dark:bg-navydark rounded-xl shadow-soft py-2 border border-black/5 dark:border-white/10"
        >
          {options.map((o) => (
            <li key={o.key}>
              <button
                type="button"
                role="option"
                aria-selected={value === o.key}
                onClick={() => {
                  onChange(o.key);
                  setOpen(false);
                }}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                  value === o.key ? "text-crimson font-semibold" : "text-navy dark:text-cream"
                } hoverable:bg-cream/60 dark:hoverable:bg-white/5`}
              >
                {o.label}
              </button>
            </li>
          ))}
        </motion.ul>
      )}
    </div>
  );
}
