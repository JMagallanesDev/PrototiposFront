import { Search } from "lucide-react";

/**
 * Pill search bar. Uncontrolled (decorative) by default for the hero;
 * pass `value` + `onChange` to make it a controlled, functional filter input.
 */
export default function SearchBar({
  placeholder = "Buscar lugares, categorías, eventos...",
  value,
  onChange,
  className = "max-w-md",
}) {
  const isControlled = value !== undefined;

  return (
    <form
      role="search"
      onSubmit={(e) => e.preventDefault()}
      className={`flex items-center w-full bg-white/95 dark:bg-navydark/60 backdrop-blur rounded-full shadow-soft pl-5 pr-1.5 py-1.5 gap-2 ${className}`}
    >
      <Search size={18} className="text-graytext dark:text-cream/60 shrink-0" aria-hidden="true" />
      <input
        type="search"
        placeholder={placeholder}
        aria-label="Buscar lugares, categorías o eventos"
        {...(isControlled ? { value, onChange } : {})}
        className="flex-1 min-w-0 bg-transparent outline-none text-sm text-navy dark:text-cream placeholder:text-graytext/70 dark:placeholder:text-cream/50 py-2"
      />
      <button
        type="submit"
        aria-label="Buscar"
        className="shrink-0 w-10 h-10 rounded-full bg-crimson text-white flex items-center justify-center shadow-pill transition-transform hoverable:scale-105 active:scale-95"
      >
        <Search size={16} aria-hidden="true" />
      </button>
    </form>
  );
}
