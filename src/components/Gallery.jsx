import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Share2, Flag, Hand, ChevronRight, X, ChevronLeft } from "lucide-react";

export default function Gallery({ images, name, favorite, onToggleFavorite }) {
  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const thumbsRef = useRef(null);

  // Close the lightbox on Escape.
  useEffect(() => {
    if (!lightboxOpen) return;
    function onKeyDown(e) {
      if (e.key === "Escape") setLightboxOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  function scrollThumbs() {
    thumbsRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  }

  return (
    <div>
      <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/10] shadow-soft">
        <AnimatePresence mode="sync">
          <motion.img
            key={active}
            src={images[active]}
            alt={`${name} — foto ${active + 1} de ${images.length}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setLightboxOpen(true)}
            className="absolute inset-0 w-full h-full object-cover cursor-zoom-in"
          />
        </AnimatePresence>

        <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label={favorite ? `Quitar ${name} de favoritos` : `Agregar ${name} a favoritos`}
            aria-pressed={favorite}
            className="w-10 h-10 rounded-full bg-white/90 backdrop-blur shadow-soft flex items-center justify-center hoverable:bg-white transition-colors"
          >
            <motion.span
              key={favorite ? "on" : "off"}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, ease: "backOut" }}
              className="flex"
            >
              <Heart size={17} className={favorite ? "fill-crimson text-crimson" : "text-graytext"} />
            </motion.span>
          </button>
          <button
            type="button"
            aria-label="Compartir este lugar"
            className="w-10 h-10 rounded-full bg-white/90 backdrop-blur shadow-soft flex items-center justify-center text-graytext hoverable:bg-white transition-colors"
          >
            <Share2 size={16} />
          </button>
          <button
            type="button"
            aria-label="Reportar este lugar"
            className="w-10 h-10 rounded-full bg-white/90 backdrop-blur shadow-soft flex items-center justify-center text-graytext hoverable:bg-white transition-colors"
          >
            <Flag size={16} />
          </button>
        </div>

        <div className="hidden sm:flex absolute bottom-4 right-4 items-center gap-2.5 bg-black/45 backdrop-blur-sm text-white text-xs rounded-xl px-3.5 py-2.5 pointer-events-none">
          <Hand size={16} aria-hidden="true" />
          <span className="leading-tight">
            Desliza para ver más fotos
            <br />
            Haz clic para ampliar
          </span>
        </div>
      </div>

      <div className="relative mt-3 flex items-center gap-2">
        <div
          ref={thumbsRef}
          className="flex-1 flex items-center gap-2.5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-1"
        >
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Ver foto ${i + 1}`}
              aria-current={active === i}
              className={`shrink-0 snap-start w-20 h-16 sm:w-24 sm:h-[4.5rem] rounded-lg overflow-hidden border-2 transition-colors ${
                active === i ? "border-crimson" : "border-transparent hoverable:border-crimson/40"
              }`}
            >
              <img src={src} alt="" aria-hidden="true" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={scrollThumbs}
          aria-label="Ver más miniaturas"
          className="shrink-0 w-9 h-9 rounded-full border border-black/10 dark:border-white/15 bg-white dark:bg-navydark/60 text-navy dark:text-cream flex items-center justify-center hoverable:border-crimson hoverable:text-crimson transition-colors"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {createPortal(
        <AnimatePresence>
          {lightboxOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              role="dialog"
              aria-modal="true"
              aria-label={`Galería ampliada de ${name}`}
              className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 sm:p-10"
              onClick={() => setLightboxOpen(false)}
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Cerrar galería ampliada"
                className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hoverable:bg-white/20 transition-colors"
              >
                <X size={20} />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive((i) => (i - 1 + images.length) % images.length);
                }}
                aria-label="Foto anterior"
                className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hoverable:bg-white/20 transition-colors"
              >
                <ChevronLeft size={20} />
              </button>

              <motion.img
                key={active}
                src={images[active]}
                alt={`${name} — foto ${active + 1} de ${images.length}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-full max-h-full rounded-xl object-contain"
              />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive((i) => (i + 1) % images.length);
                }}
                aria-label="Foto siguiente"
                className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hoverable:bg-white/20 transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
