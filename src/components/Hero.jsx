import { motion } from "framer-motion";
import { ArrowRight, Map, ChevronDown } from "lucide-react";
import BackgroundCarousel from "./BackgroundCarousel.jsx";
import SearchBar from "./SearchBar.jsx";

// Placeholder imagery: real photos of Ayacucho's colonial Plaza Mayor and
// cathedral (Wikimedia Commons, hotlinked via the stable Special:FilePath
// redirect) so the carousel reads as the intended destination, not stock art.
const DEFAULT_IMAGES = [
  "https://commons.wikimedia.org/wiki/Special:FilePath/Plaza_Mayor_de_Huamanga_(25646832758).jpg?width=1800",
  "https://commons.wikimedia.org/wiki/Special:FilePath/Plaza_de_Armas_de_Huamanga.jpg?width=1800",
  "https://commons.wikimedia.org/wiki/Special:FilePath/Centro_historico_de_Huamanga_-Ayacucho.jpg?width=1800",
  "https://commons.wikimedia.org/wiki/Special:FilePath/PLAZA_MAYOR_DE_AYACUCHO.jpg?width=1800",
];

// Stagger container for the hero copy — starts once the navbar has mostly
// settled in, then reveals headline → ornament → paragraph → CTAs → search.
const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.16, delayChildren: 0.55 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero({ images = DEFAULT_IMAGES, interval = 5500 }) {
  return (
    <section
      id="inicio"
      className="relative w-full min-h-screen min-h-[100dvh] overflow-hidden flex items-center"
    >
      {/* Capa 1 — carrusel de fondo */}
      <BackgroundCarousel images={images} interval={interval} alt="Plaza y catedral colonial de Ayacucho al atardecer" />

      {/* Capa 2 — degradado crema fijo, independiente del carrusel */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(100deg, #F5F0E6 0%, #F5F0E6 34%, rgba(245,240,230,0.88) 48%, rgba(245,240,230,0.45) 63%, rgba(245,240,230,0) 80%)",
        }}
      />
      {/* Refuerzo del degradado en móvil: envolvente arriba/abajo para legibilidad */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none md:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(245,240,230,0.96) 0%, rgba(245,240,230,0.55) 32%, rgba(245,240,230,0.6) 68%, rgba(245,240,230,0.97) 100%)",
        }}
      />

      {/* Marca de agua andina, muy sutil, borde izquierdo */}
      <svg
        aria-hidden="true"
        className="absolute left-0 top-0 h-full w-24 sm:w-36 opacity-[0.07] pointer-events-none mix-blend-multiply"
        viewBox="0 0 100 800"
        preserveAspectRatio="xMinYMin slice"
      >
        <defs>
          <pattern id="andean-greca" width="50" height="50" patternUnits="userSpaceOnUse">
            <path
              d="M0 25 L12.5 12.5 L25 25 L12.5 37.5 Z M25 25 L37.5 12.5 L50 25 L37.5 37.5 Z"
              fill="none"
              stroke="#1B2A4A"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="100" height="800" fill="url(#andean-greca)" />
      </svg>

      {/* Capa 3 — contenido */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-28 pb-24 sm:pt-32"
      >
        <div className="max-w-xl">
          <h1 className="font-serif font-bold leading-[1.05] text-[clamp(2.4rem,8vw,4.5rem)]">
            <motion.span variants={item} className="block text-navy">
              Explora la
            </motion.span>
            <motion.span variants={item} className="block text-crimson">
              historia viva
            </motion.span>
            <motion.span variants={item} className="block text-navy">
              de Ayacucho
            </motion.span>
          </h1>

          <motion.div variants={item} className="flex items-center gap-2 mt-6 mb-6">
            <span className="w-10 h-[2px] bg-gold" />
            <span className="w-2 h-2 rotate-45 bg-gold" />
          </motion.div>

          <motion.p variants={item} className="text-graytext text-base sm:text-lg leading-relaxed max-w-md">
            Descubre lugares únicos, tradiciones ancestrales y la riqueza cultural que hace de
            Ayacucho un destino inolvidable.
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row gap-3 mt-8 mb-6">
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 bg-crimson text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-pill hoverable:brightness-110 active:scale-95 transition"
            >
              Explorar lugares
              <ArrowRight size={18} />
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 bg-white/90 text-crimson font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl border border-crimson hoverable:bg-crimson hoverable:text-white active:scale-95 transition"
            >
              Ver mapa
              <Map size={18} />
            </button>
          </motion.div>

          <motion.div variants={item}>
            <SearchBar />
          </motion.div>
        </div>
      </motion.div>

      {/* Borde inferior ondulado + indicador de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="absolute bottom-0 left-0 right-0 z-20"
      >
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="w-full h-16 sm:h-20 block"
          aria-hidden="true"
        >
          <path
            d="M0 60 C 240 110, 480 0, 720 30 C 960 60, 1200 100, 1440 40 L1440 100 L0 100 Z"
            fill="#F5F0E6"
          />
        </svg>
        <div className="absolute left-1/2 -translate-x-1/2 bottom-2 sm:bottom-4">
          <ChevronDown
            size={26}
            className="text-crimson animate-bounce-soft"
            aria-label="Desplázate hacia abajo"
          />
        </div>
      </motion.div>
    </section>
  );
}
