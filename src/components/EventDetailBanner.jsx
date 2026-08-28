import { motion } from "framer-motion";
import { Heart, Share2 } from "lucide-react";

export default function EventDetailBanner({ image, title, favorite, onToggleFavorite, onShare }) {
  return (
    <div className="relative rounded-2xl overflow-hidden aspect-[16/9] sm:aspect-[21/9] shadow-soft">
      <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover" />

      <div className="absolute top-3 right-3 flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleFavorite}
          aria-label={favorite ? `Quitar ${title} de favoritos` : `Agregar ${title} a favoritos`}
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
          onClick={onShare}
          aria-label={`Compartir ${title}`}
          className="w-10 h-10 rounded-full bg-white/90 backdrop-blur shadow-soft flex items-center justify-center text-graytext hoverable:bg-white transition-colors"
        >
          <Share2 size={16} />
        </button>
      </div>
    </div>
  );
}
