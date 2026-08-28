import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import Countdown from "./Countdown.jsx";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function EventBanner({
  eyebrow = "Próximo evento",
  title = ["Semana Santa", "Ayacucho 2025"],
  subtitle = "Tradición, fe y cultura que nos une.",
  location = "Ayacucho, Perú",
  targetDate,
  // Real photo of the Ayacucho Holy Week procession (Wikimedia Commons,
  // hotlinked via the stable Special:FilePath redirect).
  image = "https://commons.wikimedia.org/wiki/Special:FilePath/R%C3%A9surrection_ayacucho_(40297272375).jpg?width=1000",
  imageAlt = "Procesión de Semana Santa en Ayacucho",
}) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="relative rounded-[20px] overflow-hidden shadow-soft"
    >
      {/* SVG curve definitions used to clip the image block */}
      <svg width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id="banner-curve-desktop" clipPathUnits="objectBoundingBox">
            <path d="M0.18,0 C0.05,0.15 0.3,0.35 0.15,0.5 C0.02,0.62 0.28,0.85 0.18,1 L1,1 L1,0 Z" />
          </clipPath>
          <clipPath id="banner-curve-mobile" clipPathUnits="objectBoundingBox">
            <path d="M0,0 L1,0 L1,0.85 C0.75,0.7 0.6,1 0.35,0.85 C0.18,0.75 0.08,0.95 0,0.85 Z" />
          </clipPath>
        </defs>
      </svg>

      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #7A1220 0%, #A5182B 100%)" }}
      />

      <div className="relative z-10 flex flex-col lg:flex-row items-stretch">
        {/* Texto */}
        <div className="lg:w-[36%] px-6 sm:px-10 py-9 sm:py-11 lg:py-12 flex flex-col justify-center gap-4">
          <motion.span
            variants={item}
            className="inline-flex w-fit items-center rounded-full border border-gold/50 bg-gold/15 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-wider text-gold uppercase"
          >
            {eyebrow}
          </motion.span>

          <motion.h3 variants={item} className="font-serif font-bold text-white leading-[1.1] text-[clamp(1.9rem,4.5vw,2.75rem)]">
            {title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </motion.h3>

          <motion.p variants={item} className="text-cream/85 text-base sm:text-lg">
            {subtitle}
          </motion.p>

          <motion.div variants={item} className="flex items-center gap-2">
            <span className="w-9 h-[2px] bg-gold" />
            <span className="w-2 h-2 rotate-45 bg-gold" />
          </motion.div>

          <motion.a
            variants={item}
            href="#agenda"
            className="inline-flex items-center gap-2 w-fit border border-gold text-cream font-semibold text-sm px-5 py-3 rounded-xl hoverable:bg-gold hoverable:text-crimsondark transition-colors"
          >
            Ver detalles del evento
            <ArrowRight size={16} />
          </motion.a>
        </div>

        {/* Contador */}
        <div className="lg:w-[26%] px-6 sm:px-10 py-2 sm:py-4 lg:py-12 flex flex-col items-center justify-center gap-5">
          <motion.div variants={item}>
            <Countdown targetDate={targetDate} />
          </motion.div>
          <motion.div
            variants={item}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-4 py-2 text-sm text-cream"
          >
            <MapPin size={15} className="text-gold" aria-hidden="true" />
            {location}
          </motion.div>
        </div>

        {/* Imagen con corte curvo */}
        <motion.div
          variants={item}
          className="relative w-full h-56 sm:h-72 lg:h-auto lg:w-[38%] lg:self-stretch"
        >
          <div
            className="absolute inset-0 [clip-path:url(#banner-curve-mobile)] lg:[clip-path:url(#banner-curve-desktop)]"
          >
            <img src={image} alt={imageAlt} loading="lazy" className="w-full h-full object-cover" />
          </div>
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="lg:hidden"
              d="M100,85 C75,70 60,100 35,85 C18,75 8,95 0,85"
              fill="none"
              stroke="#C9A24B"
              strokeWidth="1.4"
              vectorEffect="non-scaling-stroke"
            />
            <path
              className="hidden lg:block"
              d="M18,0 C5,15 30,35 15,50 C2,62 28,85 18,100"
              fill="none"
              stroke="#C9A24B"
              strokeWidth="1.4"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </motion.div>
      </div>
    </motion.div>
  );
}
