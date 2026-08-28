import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, User, Menu } from "lucide-react";
import Logo from "./Logo.jsx";
import MobileMenu from "./MobileMenu.jsx";
import ThemeSwitch from "./ThemeSwitch.jsx";

// Links with a `page` key switch the app's internal page (no real router);
// links with only `href` are same-page anchors to sections that exist.
const NAV_LINKS = [
  { label: "Inicio", page: "home" },
  { label: "Lugares", page: "lugares" },
  { label: "Mapa", href: "#mapa" },
  { label: "Agenda", page: "agenda" },
  { label: "Negocios", href: "#negocios" },
];

const MORE_LINKS = [
  { label: "Sobre Yachay", href: "#sobre" },
  { label: "Historia", href: "#historia" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar({ active = "home", onNavigate, tagline }) {
  const [moreOpen, setMoreOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState("ES");
  const [mobileOpen, setMobileOpen] = useState(false);
  const moreRef = useRef(null);
  const langRef = useRef(null);

  // Close the "Más" and language dropdowns on outside click.
  useEffect(() => {
    function onClick(e) {
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false);
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function go(page) {
    onNavigate?.(page);
  }

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-3 sm:top-5 left-0 right-0 z-50 px-3 sm:px-6"
      >
        <nav
          aria-label="Navegación principal"
          className="mx-auto max-w-7xl bg-white/95 dark:bg-navydark/90 backdrop-blur rounded-2xl shadow-soft flex items-center justify-between gap-3 px-4 sm:px-6 py-2.5 sm:py-3"
        >
          <button type="button" onClick={() => go("home")} aria-label="Yachay Ayacucho, ir al inicio">
            <Logo tagline={tagline} />
          </button>

          {/* Center links — desktop only */}
          <ul className="hidden lg:flex items-center gap-7 xl:gap-9">
            {NAV_LINKS.map((link) => {
              const isActive = link.page ? active === link.page : false;
              return (
                <li key={link.label}>
                  {link.page ? (
                    <button
                      type="button"
                      onClick={() => go(link.page)}
                      className={`relative text-sm font-medium pb-1 transition-colors ${
                        isActive ? "text-crimson" : "text-navy/80 dark:text-cream/80 hoverable:text-crimson"
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-crimson rounded-full"
                        />
                      )}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className="relative text-sm font-medium pb-1 text-navy/80 dark:text-cream/80 hoverable:text-crimson transition-colors"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              );
            })}
            <li className="relative" ref={moreRef}>
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                className="flex items-center gap-1 text-sm font-medium text-navy/80 dark:text-cream/80 hoverable:text-crimson transition-colors"
              >
                Más
                <ChevronDown size={15} className={`transition-transform ${moreOpen ? "rotate-180" : ""}`} />
              </button>
              {moreOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full mt-3 right-0 w-44 bg-white dark:bg-navydark rounded-xl shadow-soft py-2 border border-black/5 dark:border-white/10"
                >
                  {MORE_LINKS.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="block px-4 py-2 text-sm text-navy/80 dark:text-cream/80 hoverable:text-crimson hoverable:bg-cream/60 dark:hoverable:bg-white/5 transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </motion.ul>
              )}
            </li>
          </ul>

          {/* Right-hand utilities */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative hidden md:block" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-expanded={langOpen}
                aria-haspopup="true"
                aria-label="Cambiar idioma"
                className="flex items-center gap-1 text-sm font-medium text-navy/80 dark:text-cream/80 hoverable:text-crimson transition-colors px-2 py-2"
              >
                {lang}
                <ChevronDown size={15} className={`transition-transform ${langOpen ? "rotate-180" : ""}`} />
              </button>
              {langOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full mt-3 right-0 w-28 bg-white dark:bg-navydark rounded-xl shadow-soft py-2 border border-black/5 dark:border-white/10"
                >
                  {["ES", "EN", "QU"].map((code) => (
                    <li key={code}>
                      <button
                        type="button"
                        onClick={() => {
                          setLang(code);
                          setLangOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-navy/80 dark:text-cream/80 hoverable:text-crimson hoverable:bg-cream/60 dark:hoverable:bg-white/5 transition-colors"
                      >
                        {code}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </div>

            <div className="hidden sm:block w-px h-6 bg-black/10 dark:bg-white/10" />

            <ThemeSwitch className="hidden sm:inline-flex" />

            <button
              type="button"
              aria-label="Ingresar"
              className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-crimson text-white shadow-pill hoverable:brightness-110 active:scale-95 transition"
            >
              <User size={16} />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={mobileOpen}
              className="lg:hidden flex w-10 h-10 items-center justify-center rounded-full border border-black/10 dark:border-white/15 text-navy dark:text-cream"
            >
              <Menu size={19} />
            </button>
          </div>
        </nav>
      </motion.header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={NAV_LINKS}
        moreLinks={MORE_LINKS}
        active={active}
        onNavigate={go}
        lang={lang}
        setLang={setLang}
      />
    </>
  );
}
