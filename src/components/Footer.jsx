import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import Logo from "./Logo.jsx";
import SocialIcons from "./SocialIcons.jsx";
import StoreBadges from "./StoreBadges.jsx";

const USEFUL_LINKS = [
  { label: "Sobre nosotros", href: "#" },
  { label: "Términos y condiciones", href: "#" },
  { label: "Política de privacidad", href: "#" },
  { label: "Preguntas frecuentes", href: "#" },
];

const HELP_LINKS = [
  { label: "Centro de ayuda", href: "#" },
  { label: "Cómo reportar", href: "#" },
  { label: "Contacto", href: "#" },
];

const LANGUAGES = [
  { code: "es", label: "Español" },
  { code: "en", label: "English" },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

function FooterColumn({ title, links }) {
  return (
    <motion.nav variants={item} aria-label={title}>
      <h3 className="font-sans font-semibold text-footertext text-sm tracking-wide mb-4">{title}</h3>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="inline-block text-sm text-footermuted hoverable:text-gold transition-colors"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}

export default function Footer() {
  const [lang, setLang] = useState("es");

  return (
    <footer className="relative bg-footerbg text-footertext overflow-hidden">
      {/* Separador andino sutil: línea dorada + greca muy tenue */}
      <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <svg
        aria-hidden="true"
        className="absolute right-0 top-0 h-full w-24 sm:w-32 opacity-[0.035] pointer-events-none"
        viewBox="0 0 100 800"
        preserveAspectRatio="xMaxYMin slice"
      >
        <defs>
          <pattern id="footer-greca" width="50" height="50" patternUnits="userSpaceOnUse">
            <path
              d="M0 25 L12.5 12.5 L25 25 L12.5 37.5 Z M25 25 L37.5 12.5 L50 25 L37.5 37.5 Z"
              fill="none"
              stroke="#C9A24B"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="100" height="800" fill="url(#footer-greca)" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-14 sm:pt-16 pb-8">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1fr_1.3fr] gap-x-8 gap-y-12 sm:gap-y-14"
        >
          {/* Columna marca */}
          <motion.div variants={item} className="sm:col-span-2 lg:col-span-1 flex flex-col gap-5 max-w-sm">
            <Logo variant="dark" />
            <p className="text-sm text-footermuted leading-relaxed">
              Plataforma digital para la difusión y promoción del patrimonio cultural de Ayacucho.
            </p>
            <SocialIcons />
          </motion.div>

          <FooterColumn title="Enlaces útiles" links={USEFUL_LINKS} />
          <FooterColumn title="Ayuda" links={HELP_LINKS} />

          {/* Columna idioma */}
          <motion.div variants={item}>
            <h3 className="font-sans font-semibold text-footertext text-sm tracking-wide mb-4">Idioma</h3>
            <ul className="flex flex-col gap-3">
              {LANGUAGES.map((l) => (
                <li key={l.code}>
                  <button
                    type="button"
                    onClick={() => setLang(l.code)}
                    aria-pressed={lang === l.code}
                    className={`text-sm text-left transition-colors ${
                      lang === l.code ? "text-crimson font-semibold" : "text-footermuted hoverable:text-gold"
                    }`}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Columna descarga la app */}
          <motion.div variants={item} className="flex flex-col gap-4">
            <h3 className="font-sans font-semibold text-footertext text-sm tracking-wide">Descarga la app</h3>
            <p className="text-sm text-footermuted leading-relaxed">
              Próximamente disponible en iOS y Android.
            </p>
            <StoreBadges />
          </motion.div>
        </motion.div>

        <div className="h-px w-full bg-footertext/10 my-10" aria-hidden="true" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-xs text-footermuted">© 2025 Yachay Ayacucho. Todos los derechos reservados.</p>
          <p className="text-xs text-footermuted inline-flex items-center gap-1.5">
            Hecho con <Heart size={13} className="fill-crimson text-crimson" aria-hidden="true" /> en Ayacucho
            <span aria-hidden="true" className="inline-flex ml-1 opacity-40">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2 20 6v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6z"
                  stroke="#C9A24B"
                  strokeWidth="1.5"
                />
                <circle cx="12" cy="10" r="2.4" stroke="#C9A24B" strokeWidth="1.5" />
              </svg>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
