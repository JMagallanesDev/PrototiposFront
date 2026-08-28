import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, Church, Landmark, Trees, Building, Triangle } from "lucide-react";
import SearchBar from "../components/SearchBar.jsx";
import CategoryFilters from "../components/CategoryFilters.jsx";
import SortDropdown from "../components/SortDropdown.jsx";
import PlaceCard from "../components/PlaceCard.jsx";
import Pagination from "../components/Pagination.jsx";

const CATEGORIES = [
  { key: "todos", label: "Todos", icon: LayoutGrid },
  { key: "Iglesia", label: "Iglesias", icon: Church },
  { key: "Museo", label: "Museos", icon: Landmark },
  { key: "Plaza", label: "Plazas", icon: Trees },
  { key: "Casona", label: "Casonas", icon: Building },
  { key: "Sitio arqueológico", label: "Sitios arqueológicos", icon: Triangle },
];

const DEFAULT_PLACES = [
  { id: "catedral", name: "Catedral de Ayacucho", categoryLabel: "Iglesia", category: "Iglesia", price: 10, rating: 4.8, reviews: 245, distanceMin: 3, open: true, image: "https://picsum.photos/seed/catedral-lugares/700/525" },
  { id: "santodomingo", name: "Iglesia de Santo Domingo", categoryLabel: "Iglesia", category: "Iglesia", price: 0, rating: 4.7, reviews: 182, distanceMin: 4, open: true, image: "https://picsum.photos/seed/santodomingo-lugares/700/525" },
  { id: "museounanue", name: "Museo Hipólito Unanue", categoryLabel: "Museo", category: "Museo", price: 8, rating: 4.6, reviews: 131, distanceMin: 6, open: true, image: "https://picsum.photos/seed/museounanue-lugares/700/525" },
  { id: "plazaarmas", name: "Plaza de Armas", categoryLabel: "Plaza", category: "Plaza", price: 0, rating: 4.8, reviews: 312, distanceMin: 2, open: true, image: "https://picsum.photos/seed/plazaarmas-lugares/700/525" },
  { id: "casaalfarero", name: "Casa del Alfarero", categoryLabel: "Casona", category: "Casona", price: 5, rating: 4.5, reviews: 98, distanceMin: 7, open: true, image: "https://picsum.photos/seed/casaalfarero-lugares/700/525" },
  { id: "templocompania", name: "Templo de la Compañía", categoryLabel: "Iglesia", category: "Iglesia", price: 0, rating: 4.7, reviews: 156, distanceMin: 5, open: true, image: "https://picsum.photos/seed/templocompania-lugares/700/525" },
  { id: "wari", name: "Complejo Arqueológico de Wari", categoryLabel: "Sitio arqueológico", category: "Sitio arqueológico", price: 15, rating: 4.6, reviews: 87, distanceMin: 25, open: true, image: "https://picsum.photos/seed/wari-lugares/700/525" },
  { id: "museomemoria", name: "Museo de la Memoria", categoryLabel: "Museo", category: "Museo", price: 0, rating: 4.4, reviews: 64, distanceMin: 8, open: true, image: "https://picsum.photos/seed/museomemoria-lugares/700/525" },
  { id: "plazasantana", name: "Plaza Santa Ana", categoryLabel: "Plaza", category: "Plaza", price: 0, rating: 4.5, reviews: 120, distanceMin: 10, open: true, image: "https://picsum.photos/seed/plazasantana-lugares/700/525" },
  { id: "casonavivanco", name: "Casona Vivanco", categoryLabel: "Casona", category: "Casona", price: 6, rating: 4.3, reviews: 52, distanceMin: 9, open: true, image: "https://picsum.photos/seed/casonavivanco-lugares/700/525" },
  { id: "sancristobal", name: "Iglesia de San Cristóbal", categoryLabel: "Iglesia", category: "Iglesia", price: 0, rating: 4.6, reviews: 110, distanceMin: 6, open: true, image: "https://picsum.photos/seed/sancristobal-lugares/700/525" },
  { id: "vilcashuaman", name: "Complejo Arqueológico de Vilcashuamán", categoryLabel: "Sitio arqueológico", category: "Sitio arqueológico", price: 12, rating: 4.7, reviews: 73, distanceMin: 40, open: true, image: "https://picsum.photos/seed/vilcashuaman-lugares/700/525" },
  { id: "acuchimay", name: "Mirador de Acuchimay", categoryLabel: "Plaza", category: "Plaza", price: 0, rating: 4.5, reviews: 95, distanceMin: 15, open: true, image: "https://picsum.photos/seed/acuchimay-lugares/700/525" },
  { id: "artepopular", name: "Museo de Arte Popular", categoryLabel: "Museo", category: "Museo", price: 5, rating: 4.4, reviews: 48, distanceMin: 12, open: true, image: "https://picsum.photos/seed/artepopular-lugares/700/525" },
  { id: "bozasolis", name: "Casona Boza y Solís", categoryLabel: "Casona", category: "Casona", price: 0, rating: 4.2, reviews: 39, distanceMin: 8, open: true, image: "https://picsum.photos/seed/bozasolis-lugares/700/525" },
];

const PER_PAGE = 6;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function PlacesPage({ places = DEFAULT_PLACES, onOpenPlace }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("todos");
  const [sort, setSort] = useState("relevancia");
  const [page, setPage] = useState(1);
  const [favorites, setFavorites] = useState({});

  // Any change to the active filters should land the user back on page 1.
  useEffect(() => {
    setPage(1);
  }, [query, category, sort]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = places.filter((p) => {
      const matchesCategory = category === "todos" || p.category === category;
      const matchesQuery =
        q === "" || p.name.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    else if (sort === "distance") list = [...list].sort((a, b) => a.distanceMin - b.distanceMin);
    else if (sort === "price") list = [...list].sort((a, b) => a.price - b.price);

    return list;
  }, [places, query, category, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  function toggleFavorite(id) {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <main className="relative bg-cream dark:bg-navydark min-h-screen overflow-hidden pt-28 sm:pt-32 pb-20 transition-colors duration-300">
      {/* Marca de agua andina en los bordes laterales */}
      <svg
        aria-hidden="true"
        className="absolute left-0 top-0 h-full w-20 sm:w-28 opacity-[0.06] dark:opacity-[0.04] pointer-events-none"
        viewBox="0 0 100 800"
        preserveAspectRatio="xMinYMin slice"
      >
        <defs>
          <pattern id="places-page-greca" width="50" height="50" patternUnits="userSpaceOnUse">
            <path
              d="M0 25 L12.5 12.5 L25 25 L12.5 37.5 Z M25 25 L37.5 12.5 L50 25 L37.5 37.5 Z"
              fill="none"
              stroke="#1B2A4A"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="100" height="800" fill="url(#places-page-greca)" />
      </svg>
      <svg
        aria-hidden="true"
        className="absolute right-0 top-0 h-full w-20 sm:w-28 opacity-[0.06] dark:opacity-[0.04] pointer-events-none"
        viewBox="0 0 100 800"
        preserveAspectRatio="xMaxYMin slice"
      >
        <rect width="100" height="800" fill="url(#places-page-greca)" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-6 sm:gap-8">
        <motion.div variants={container} initial="hidden" animate="visible" className="flex flex-col gap-6 sm:gap-8">
          <motion.div variants={item}>
            <h1 className="font-serif font-bold text-navy dark:text-cream text-[clamp(2rem,5vw,2.75rem)] leading-tight">
              Lugares patrimoniales
            </h1>
            <p className="text-graytext dark:text-cream/60 text-base sm:text-lg mt-2">
              Explora la historia viva de Huamanga.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <SearchBar
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar lugares, categorías..."
              className="max-w-none"
            />
          </motion.div>

          <motion.div variants={item} className="flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="flex-1 min-w-0">
              <CategoryFilters categories={CATEGORIES} active={category} onChange={setCategory} />
            </div>
            <SortDropdown value={sort} onChange={setSort} />
          </motion.div>
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {paginated.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                favorite={!!favorites[place.id]}
                onToggleFavorite={toggleFavorite}
                onOpen={onOpenPlace ? () => onOpenPlace(place) : undefined}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {paginated.length === 0 && (
          <p className="text-center text-graytext dark:text-cream/60 py-10">
            No se encontraron lugares con esos filtros.
          </p>
        )}

        <Pagination page={page} pageCount={pageCount} onChange={setPage} />
      </div>
    </main>
  );
}
