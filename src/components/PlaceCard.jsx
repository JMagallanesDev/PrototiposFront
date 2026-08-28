import { forwardRef } from "react";
import { motion } from "framer-motion";
import { Heart, Footprints } from "lucide-react";
import StarRating from "./StarRating.jsx";

// AnimatePresence (mode="popLayout") attaches a ref to its direct children
// to measure them during exit — forwardRef is required for that to work.
const PlaceCard = forwardRef(function PlaceCard({ place, favorite, onToggleFavorite, onOpen }, ref) {
  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      onClick={onOpen}
      role={onOpen ? "button" : undefined}
      tabIndex={onOpen ? 0 : undefined}
      onKeyDown={
        onOpen
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpen();
              }
            }
          : undefined
      }
      className={`bg-white dark:bg-navydark/50 rounded-[14px] shadow-soft overflow-hidden flex flex-col hoverable:shadow-[0_20px_45px_-15px_rgba(27,42,74,0.25)] transition-shadow ${
        onOpen ? "cursor-pointer" : ""
      }`}
    >
      <div className="relative aspect-[4/3]">
        <img
          src={place.image}
          alt={place.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(place.id);
          }}
          aria-label={favorite ? `Quitar ${place.name} de favoritos` : `Agregar ${place.name} a favoritos`}
          aria-pressed={favorite}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 shadow-soft flex items-center justify-center"
        >
          <motion.span
            key={favorite ? "on" : "off"}
            initial={{ scale: 0.6 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, ease: "backOut" }}
            className="flex"
          >
            <Heart size={16} className={favorite ? "fill-crimson text-crimson" : "text-graytext"} />
          </motion.span>
        </button>

        {place.open && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-andeangreen/90 text-white text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white" aria-hidden="true" />
            Abierto ahora
          </span>
        )}
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <h3 className="font-serif font-semibold text-navy dark:text-cream text-lg leading-snug">{place.name}</h3>

        <div className="flex items-center justify-between gap-2 mt-2.5">
          <span className="inline-flex items-center bg-crimson text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            {place.categoryLabel}
          </span>
          <span className="text-sm font-bold text-navy dark:text-cream shrink-0">
            {place.price === 0 ? "Gratis" : `S/ ${place.price}`}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 flex-wrap mt-3">
          <div className="flex items-center gap-1.5">
            <StarRating value={place.rating} size={13} />
            <span className="text-sm font-bold text-navy dark:text-cream">{place.rating}</span>
            <span className="text-xs text-graytext dark:text-cream/50">({place.reviews})</span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs text-graytext dark:text-cream/50 whitespace-nowrap">
            <Footprints size={13} aria-hidden="true" />a {place.distanceMin} min caminando
          </span>
        </div>
      </div>
    </motion.div>
  );
});

export default PlaceCard;
