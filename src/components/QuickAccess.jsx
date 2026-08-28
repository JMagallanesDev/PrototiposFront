import { motion } from "framer-motion";
import { Landmark, MapPinned, Calendar, AlertTriangle, Store, BookMarked, ArrowRight } from "lucide-react";

const DEFAULT_CARDS = [
  {
    icon: Landmark,
    title: ["Lugares", "Patrimoniales"],
    description: "Descubre nuestro legado cultural",
    text: "text-crimson",
    tint: "bg-crimson/10",
    border: "border-crimson",
  },
  {
    icon: MapPinned,
    title: ["Mapa 3D", "Interactivo"],
    description: "Explora Ayacucho en 3 dimensiones",
    text: "text-navy",
    tint: "bg-navy/10",
    border: "border-navy",
  },
  {
    icon: Calendar,
    title: ["Agenda", "Cultural"],
    description: "Conoce los próximos eventos",
    text: "text-gold",
    tint: "bg-gold/15",
    border: "border-gold",
  },
  {
    icon: AlertTriangle,
    title: ["Reportar", "Incidentes"],
    description: "Ayúdanos a mantener nuestro patrimonio",
    text: "text-andeangreen",
    tint: "bg-andeangreen/10",
    border: "border-andeangreen",
  },
  {
    icon: Store,
    title: ["Negocios", "Locales"],
    description: "Apoya a nuestros emprendedores",
    text: "text-andeanpurple",
    tint: "bg-andeanpurple/10",
    border: "border-andeanpurple",
  },
  {
    icon: BookMarked,
    title: ["Pasaporte", "Patrimonial"],
    description: "Colecciona sellos y vive la experiencia",
    text: "text-coral",
    tint: "bg-coral/10",
    border: "border-coral",
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

function QuickCard({ card }) {
  const Icon = card.icon;
  return (
    <motion.a
      href="#"
      variants={item}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`group relative flex flex-col bg-white rounded-2xl shadow-soft px-5 py-6 border-b-4 ${card.border} hoverable:shadow-[0_20px_45px_-15px_rgba(27,42,74,0.25)] transition-shadow`}
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.tint} mb-4`}>
        <Icon size={22} className={card.text} aria-hidden="true" />
      </div>

      <h4 className="font-serif font-semibold text-navy text-lg leading-snug">
        {card.title.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h4>

      <p className="text-graytext text-sm mt-2 leading-snug flex-1">{card.description}</p>

      <ArrowRight
        size={18}
        className={`mt-4 ${card.text} transition-transform group-hoverable:translate-x-1`}
        aria-hidden="true"
      />
    </motion.a>
  );
}

export default function QuickAccess({ cards = DEFAULT_CARDS }) {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8"
      >
        <h2 className="font-serif font-bold text-navy text-[clamp(1.6rem,3.5vw,2.25rem)]">Accesos rápidos</h2>
        <div className="flex items-center gap-2 mt-3">
          <span className="w-9 h-[2px] bg-gold" />
          <span className="w-2 h-2 rotate-45 bg-gold" />
        </div>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-5"
      >
        {cards.map((card) => (
          <QuickCard key={card.title.join(" ")} card={card} />
        ))}
      </motion.div>
    </div>
  );
}
