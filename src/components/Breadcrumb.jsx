import { Home, ChevronRight } from "lucide-react";

/** `items`: [{ label, onClick? }] — the last item is treated as the current page. */
export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="Miga de pan" className="flex items-center gap-1.5 text-sm flex-wrap">
      <button
        type="button"
        onClick={items[0]?.onClick}
        aria-label="Ir al inicio"
        className="flex items-center text-graytext dark:text-cream/50 hoverable:text-crimson transition-colors"
      >
        <Home size={15} />
      </button>
      {items.map((item, i) => (
        <span key={item.label} className="flex items-center gap-1.5">
          <ChevronRight size={13} className="text-graytext/50 dark:text-cream/30" aria-hidden="true" />
          {i === items.length - 1 ? (
            <span className="text-navy dark:text-cream font-medium" aria-current="page">
              {item.label}
            </span>
          ) : (
            <button
              type="button"
              onClick={item.onClick}
              className="text-graytext dark:text-cream/50 hoverable:text-crimson transition-colors"
            >
              {item.label}
            </button>
          )}
        </span>
      ))}
    </nav>
  );
}
