import { motion } from "framer-motion";
import { Landmark, Church, Palette, BookOpen, MapPin, Clock, ArrowRight } from "lucide-react";

const DEFAULT_ROUTES = [
  {
    id: "colonial",
    title: "Ruta Colonial",
    description: "Recorre casonas, plazas y monumentos de la época virreinal.",
    stops: 6,
    duration: "2h aprox.",
    icon: Landmark,
    bg: "bg-navy",
    border: "border-navy",
    text: "text-navy",
  },
  {
    id: "templos",
    title: "Ruta de Templos",
    description: "Visita los templos más importantes y su arte religioso.",
    stops: 8,
    duration: "2.5h aprox.",
    icon: Church,
    bg: "bg-andeangreen",
    border: "border-andeangreen",
    text: "text-andeangreen",
  },
  {
    id: "artesanal",
    title: "Ruta Artesanal",
    description: "Descubre talleres y tiendas de artesanías tradicionales.",
    stops: 5,
    duration: "2h aprox.",
    icon: Palette,
    bg: "bg-crimson",
    border: "border-crimson",
    text: "text-crimson",
  },
  {
    id: "historica",
    title: "Ruta Histórica",
    description: "Conoce los hechos y personajes que marcaron nuestra historia.",
    stops: 7,
    duration: "2.5h aprox.",
    icon: BookOpen,
    bg: "bg-gold",
    border: "border-gold",
    text: "text-gold",
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function RouteCard({ route }) {
  const Icon = route.icon;
  return (
    <motion.div
      variants={item}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`flex flex-col bg-white rounded-2xl shadow-soft px-5 py-6 border-b-4 ${route.border} hoverable:shadow-[0_20px_45px_-15px_rgba(27,42,74,0.25)] transition-shadow`}
    >
      <div className={`w-14 h-14 rounded-full flex items-center justify-center ${route.bg} mb-4`}>
        <Icon size={24} className="text-white" aria-hidden="true" />
      </div>

      <h4 className="font-serif font-semibold text-navy text-lg leading-snug">{route.title}</h4>
      <p className="text-graytext text-sm mt-2 leading-snug flex-1">{route.description}</p>

      <div className="flex items-center justify-between mt-5 pt-4 border-t border-black/5">
        <div className="flex items-center gap-3 text-xs text-graytext">
          <span className="inline-flex items-center gap-1">
            <MapPin size={13} aria-hidden="true" />
            {route.stops} paradas
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock size={13} aria-hidden="true" />
            {route.duration}
          </span>
        </div>
        <a
          href={`#ruta-${route.id}`}
          aria-label={`Ver ${route.title}`}
          className={`w-8 h-8 shrink-0 rounded-full ${route.bg} flex items-center justify-center text-white hoverable:brightness-110 transition`}
        >
          <ArrowRight size={15} />
        </a>
      </div>
    </motion.div>
  );
}

export default function ThematicRoutes({ routes = DEFAULT_ROUTES }) {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-between gap-4 mb-8"
      >
        <h2 className="font-serif font-bold text-[clamp(1.7rem,3.8vw,2.5rem)]">
          <span className="text-navy">Rutas </span>
          <span className="text-crimson">temáticas</span>
        </h2>
        <a
          href="#rutas"
          className="inline-flex items-center gap-1.5 text-crimson font-semibold text-sm hoverable:underline underline-offset-4"
        >
          Ver todas las rutas
          <ArrowRight size={16} />
        </a>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
      >
        {routes.map((route) => (
          <RouteCard key={route.id} route={route} />
        ))}
      </motion.div>
    </div>
  );
}
