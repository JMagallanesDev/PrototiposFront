import { motion } from "framer-motion";
import { Church, Camera, Landmark, Eye, Box, ArrowRight, Info } from "lucide-react";

const DEFAULT_PINS = [
  { id: "catedral", label: "Catedral de Ayacucho", icon: Church, bg: "bg-crimson", top: "44%", left: "26%" },
  { id: "plaza", label: "Plaza de Armas", icon: Camera, bg: "bg-gold", top: "22%", left: "58%" },
  { id: "museo", label: "Museo Regional", icon: Landmark, bg: "bg-andeanpurple", top: "28%", left: "86%" },
  { id: "sanfrancisco", label: "Templo de San Francisco", icon: Church, bg: "bg-andeangreen", top: "64%", left: "66%" },
  { id: "mirador", label: "Mirador de Acuchimay", icon: Eye, bg: "bg-navy", top: "58%", left: "92%" },
];

const item = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function Pin({ pin }) {
  const Icon = pin.icon;
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-full flex items-center gap-2"
      style={{ top: pin.top, left: pin.left }}
    >
      <div
        className={`relative w-8 h-8 sm:w-9 sm:h-9 shrink-0 shadow-md ${pin.bg}`}
        style={{ borderRadius: "50% 50% 50% 0", transform: "rotate(-45deg)" }}
      >
        <Icon
          size={15}
          className="text-white absolute top-1/2 left-1/2"
          style={{ transform: "translate(-50%, -50%) rotate(45deg)" }}
          aria-hidden="true"
        />
      </div>
      <span className="hidden sm:inline-block bg-white rounded-full px-2.5 py-1 text-xs font-medium text-navy shadow-soft whitespace-nowrap">
        {pin.label}
      </span>
    </div>
  );
}

export default function MapPreview({
  pins = DEFAULT_PINS,
  mapImage = "https://commons.wikimedia.org/wiki/Special:FilePath/Ciudad_de_Ayacucho.jpg?width=1400",
}) {
  return (
    <motion.div
      variants={item}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="bg-white rounded-[20px] shadow-soft flex flex-col lg:flex-row items-stretch"
    >
      {/* Texto */}
      <div className="lg:w-[30%] px-6 sm:px-10 py-9 sm:py-11 flex flex-col justify-center gap-4">
        <h3 className="font-serif font-bold leading-[1.15] text-[clamp(1.6rem,3.2vw,2.1rem)]">
          <span className="block text-navy">Explora el mapa</span>
          <span className="block text-crimson">del patrimonio</span>
        </h3>
        <p className="text-graytext text-base leading-relaxed">
          Descubre lugares históricos, culturales y naturales en el corazón de Huamanga.
        </p>
        <a
          href="#mapa"
          className="inline-flex items-center gap-2 w-fit bg-crimson text-white font-semibold text-sm px-5 py-3 rounded-xl shadow-pill hoverable:brightness-110 active:scale-95 transition"
        >
          <Box size={17} />
          Abrir mapa 3D completo
          <ArrowRight size={16} />
        </a>
      </div>

      {/* Preview de mapa, no interactivo */}
      <div className="relative lg:w-[70%] w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:self-stretch">
        <div className="absolute inset-0 overflow-hidden rounded-b-[20px] lg:rounded-b-none lg:rounded-r-[20px]">
          <img
            src={mapImage}
            alt="Vista aérea del centro histórico de Huamanga usada como fondo del mapa"
            loading="lazy"
            className="w-full h-full object-cover grayscale-[35%] sepia-[.25] saturate-[.7] contrast-[.92] brightness-105"
          />
          <div className="absolute inset-0 bg-cream/55" aria-hidden="true" />
        </div>

        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center font-serif font-bold text-navy/10 text-[clamp(2.5rem,9vw,6rem)] tracking-widest select-none pointer-events-none"
        >
          HUAMANGA
        </span>

        <div className="absolute inset-0">
          {pins.map((pin) => (
            <Pin key={pin.id} pin={pin} />
          ))}
        </div>

        <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 inline-flex items-center gap-1.5 bg-white/95 rounded-full px-3 py-1.5 text-xs font-medium text-graytext shadow-soft">
          <Info size={13} className="text-navy/60" aria-hidden="true" />
          Vista previa no interactiva
        </div>
      </div>
    </motion.div>
  );
}
