import { AnimatePresence, motion } from "framer-motion";
import { X, User, ChevronDown } from "lucide-react";
import ThemeSwitch from "./ThemeSwitch.jsx";

export default function MobileMenu({ open, onClose, links, moreLinks = [], active, onNavigate, lang, setLang }) {
  function handleNavigate(page) {
    onNavigate(page);
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-navy/50 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 z-[70] h-[100dvh] w-[82%] max-w-xs bg-cream dark:bg-navydark shadow-soft lg:hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-black/10 dark:border-white/10">
              <span className="font-serif font-semibold text-navy dark:text-cream text-lg">Menú</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar menú"
                className="w-11 h-11 flex items-center justify-center rounded-full border border-black/10 dark:border-white/15 text-navy dark:text-cream"
              >
                <X size={20} />
              </button>
            </div>

            <ul className="flex-1 overflow-y-auto px-5 py-4 space-y-1">
              {links.map((link) => (
                <li key={link.label}>
                  {link.page ? (
                    <button
                      type="button"
                      onClick={() => handleNavigate(link.page)}
                      className={`w-full flex items-center justify-between py-3.5 text-base font-medium border-b border-black/5 dark:border-white/5 ${
                        active === link.page ? "text-crimson" : "text-navy dark:text-cream"
                      }`}
                    >
                      {link.label}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      onClick={onClose}
                      className="flex items-center justify-between py-3.5 text-base font-medium border-b border-black/5 dark:border-white/5 text-navy dark:text-cream"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
              {moreLinks.length > 0 && (
                <li>
                  <div className="flex items-center justify-between py-3.5 text-base font-medium border-b border-black/5 dark:border-white/5 text-navy dark:text-cream">
                    Más
                    <ChevronDown size={17} />
                  </div>
                  <ul className="pl-4 space-y-1">
                    {moreLinks.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          onClick={onClose}
                          className="block py-2.5 text-sm text-graytext dark:text-cream/60"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              )}
            </ul>

            <div className="px-5 py-5 border-t border-black/10 dark:border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-graytext dark:text-cream/70">Idioma</span>
                <div className="flex gap-2">
                  {["ES", "EN", "QU"].map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                        lang === code
                          ? "bg-crimson text-white border-crimson"
                          : "border-black/10 dark:border-white/15 text-navy dark:text-cream"
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-graytext dark:text-cream/70">Tema</span>
                <ThemeSwitch />
              </div>

              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 bg-crimson text-white text-sm font-semibold px-5 py-3.5 rounded-xl shadow-pill active:scale-95 transition"
              >
                <User size={16} />
                Ingresar
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
