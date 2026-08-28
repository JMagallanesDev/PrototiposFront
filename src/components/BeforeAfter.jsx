import { useState } from "react";
import { Image as ImageIcon, ChevronsLeftRight, MapPin } from "lucide-react";

/**
 * Before/after image comparator. A native range input spans the whole box —
 * it drives the reveal via clip-path and gives mouse, touch and keyboard
 * dragging for free, while a decorative handle mirrors its value visually.
 */
export default function BeforeAfter({ beforeImage, afterImage, placeName }) {
  const [percent, setPercent] = useState(50);

  return (
    <section aria-labelledby="antes-ahora-heading">
      <h2
        id="antes-ahora-heading"
        className="flex items-center gap-2.5 font-serif font-semibold text-navy dark:text-cream text-xl sm:text-2xl mb-4"
      >
        <ImageIcon size={20} className="text-crimson" aria-hidden="true" />
        Antes y Ahora
      </h2>

      <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden shadow-soft select-none touch-none">
        <img
          src={afterImage}
          alt={`${placeName} en la actualidad`}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}>
          <img
            src={beforeImage}
            alt={`${placeName} en una fotografía histórica`}
            className="absolute inset-0 w-full h-full object-cover sepia-[.35] contrast-[.95]"
            draggable={false}
          />
        </div>

        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)] pointer-events-none"
          style={{ left: `${percent}%` }}
          aria-hidden="true"
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none w-10 h-10 rounded-full bg-white shadow-soft flex items-center justify-center"
          style={{ left: `${percent}%` }}
          aria-hidden="true"
        >
          <ChevronsLeftRight size={17} className="text-crimson" />
        </div>

        <span className="absolute top-3 left-3 bg-black/50 text-white text-xs font-semibold px-2.5 py-1 rounded-full pointer-events-none">
          Antes
        </span>
        <span className="absolute top-3 right-3 bg-black/50 text-white text-xs font-semibold px-2.5 py-1 rounded-full pointer-events-none">
          Ahora
        </span>

        <button
          type="button"
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-white/95 text-navy text-xs font-semibold px-3 py-2 rounded-full shadow-soft hoverable:bg-white transition-colors"
        >
          <MapPin size={14} className="text-crimson" aria-hidden="true" />
          Párate aquí
        </button>

        <input
          type="range"
          min={0}
          max={100}
          value={percent}
          onChange={(e) => setPercent(Number(e.target.value))}
          aria-label={`Comparar ${placeName} antes y ahora`}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize touch-none"
        />
      </div>
    </section>
  );
}
