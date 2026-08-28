import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ page, pageCount, onChange }) {
  if (pageCount <= 1) return null;
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1);

  return (
    <nav aria-label="Paginación de lugares" className="flex items-center justify-center gap-2 flex-wrap">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Página anterior"
        className="w-10 h-10 flex items-center justify-center rounded-full border border-black/10 dark:border-white/15 text-navy dark:text-cream disabled:opacity-40 disabled:cursor-not-allowed hoverable:border-crimson hoverable:text-crimson transition-colors"
      >
        <ChevronLeft size={17} />
      </button>

      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onChange(p)}
          aria-current={p === page ? "page" : undefined}
          className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-semibold transition-colors ${
            p === page
              ? "bg-crimson text-white"
              : "border border-black/10 dark:border-white/15 text-navy dark:text-cream hoverable:border-crimson hoverable:text-crimson"
          }`}
        >
          {p}
        </button>
      ))}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === pageCount}
        aria-label="Página siguiente"
        className="w-10 h-10 flex items-center justify-center rounded-full border border-black/10 dark:border-white/15 text-navy dark:text-cream disabled:opacity-40 disabled:cursor-not-allowed hoverable:border-crimson hoverable:text-crimson transition-colors"
      >
        <ChevronRight size={17} />
      </button>
    </nav>
  );
}
