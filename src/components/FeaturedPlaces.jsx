import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Church, Landmark, ArrowRight } from "lucide-react";
import StarRating from "./StarRating.jsx";

// Real photos of each landmark (Wikimedia Commons, hotlinked via the
// stable Special:FilePath redirect) so the cards show the actual places.
const DEFAULT_PLACES = [
  {
    id: "catedral",
    name: "Catedral de Ayacucho",
    category: "Iglesia",
    price: "Gratis",
    rating: 4.8,
    reviews: 256,
    open: true,
    icon: Church,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Catedral_de_Huamanga_-_Ayacucho.jpg?width=700",
  },
  {
    id: "plaza",
    name: "Plaza de Armas de Huamanga",
    category: "Histórico",
    price: "Gratis",
    rating: 4.7,
    reviews: 189,
    open: true,
    icon: Landmark,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Plaza_de_Armas_de_Huamanga.jpg?width=700",
  },
  {
    id: "santodomingo",
    name: "Iglesia de Santo Domingo",
    category: "Iglesia",
    price: "Gratis",
    rating: 4.7,
    reviews: 132,
    open: true,
    icon: Church,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Fachada,_iglesia_de_Santo_Domingo,_Huamanga,_Ayacucho.jpg?width=700",
  },
  {
    id: "museo",
    name: "Museo Regional de Ayacucho",
    category: "Museo",
    price: "S/ 10.00",
    rating: 4.6,
    reviews: 98,
    open: true,
    icon: Landmark,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Misi%C3%B3n_Ayacucho_DSC_4107.jpg?width=700",
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function PlaceCard({ place, favorite, onToggleFavorite, onOpen }) {
  const Icon = place.icon;

  return (
    <motion.div
      variants={item}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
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
      className={`bg-white rounded-[14px] shadow-soft flex flex-col hoverable:shadow-[0_20px_45px_-15px_rgba(27,42,74,0.25)] transition-shadow ${
        onOpen ? "cursor-pointer" : ""
      }`}
    >
      <div className="relative">
        <div className="aspect-[4/3] rounded-t-[14px] overflow-hidden">
          <img src={place.image} alt={place.name} loading="lazy" className="w-full h-full object-cover" />
        </div>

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
            <Heart size={17} className={favorite ? "fill-crimson text-crimson" : "text-graytext"} />
          </motion.span>
        </button>

        <div className="absolute -bottom-5 left-4 w-11 h-11 rounded-full bg-crimson border-4 border-white shadow-soft flex items-center justify-center">
          <Icon size={17} className="text-white" aria-hidden="true" />
        </div>
      </div>

      <div className="pt-8 px-4 sm:px-5 pb-5 flex flex-col flex-1">
        <h3 className="font-serif font-semibold text-navy text-lg leading-snug">{place.name}</h3>

        <div className="flex items-center justify-between mt-2.5">
          <span className="inline-flex items-center bg-crimson/10 text-crimson text-xs font-semibold px-2.5 py-1 rounded-full">
            {place.category}
          </span>
          <span className="text-sm font-bold text-navy">{place.price}</span>
        </div>

        <div className="flex items-center gap-1.5 mt-3">
          <span className="text-sm font-bold text-navy">{place.rating}</span>
          <StarRating value={place.rating} size={13} />
          <span className="text-xs text-graytext">({place.reviews})</span>
        </div>

        {place.open && (
          <span className="inline-flex items-center gap-1.5 w-fit bg-andeangreen/10 text-andeangreen text-xs font-medium px-2.5 py-1 rounded-full mt-3">
            <span className="w-1.5 h-1.5 rounded-full bg-andeangreen" />
            Abierto ahora
          </span>
        )}
      </div>
    </motion.div>
  );
}

export default function FeaturedPlaces({ places = DEFAULT_PLACES, onViewAll, onOpenPlace }) {
  const [favorites, setFavorites] = useState({});

  function toggleFavorite(id) {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8"
      >
        <div>
          <h2 className="font-serif font-bold text-[clamp(1.7rem,3.8vw,2.5rem)] leading-tight">
            <span className="text-navy">Lugares </span>
            <span className="text-crimson">destacados</span>
          </h2>
          <div className="flex items-center gap-2 mt-3">
            <span className="w-9 h-[2px] bg-gold" />
            <span className="w-2 h-2 rotate-45 bg-gold" />
            <span className="text-graytext text-sm ml-1">Descubre los lugares más emblemáticos de Ayacucho</span>
          </div>
        </div>

        {onViewAll ? (
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center justify-center gap-2 border border-crimson text-crimson font-semibold text-sm px-5 py-2.5 rounded-xl w-fit hoverable:bg-crimson hoverable:text-white transition-colors"
          >
            Ver todos los lugares
            <ArrowRight size={16} />
          </button>
        ) : (
          <a
            href="#lugares"
            className="inline-flex items-center justify-center gap-2 border border-crimson text-crimson font-semibold text-sm px-5 py-2.5 rounded-xl w-fit hoverable:bg-crimson hoverable:text-white transition-colors"
          >
            Ver todos los lugares
            <ArrowRight size={16} />
          </a>
        )}
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
      >
        {places.map((place) => (
          <PlaceCard
            key={place.id}
            place={place}
            favorite={!!favorites[place.id]}
            onToggleFavorite={toggleFavorite}
            onOpen={onOpenPlace ? () => onOpenPlace(place) : undefined}
          />
        ))}
      </motion.div>
    </div>
  );
}
