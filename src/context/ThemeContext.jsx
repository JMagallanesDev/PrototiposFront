import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

function getInitialDark() {
  try {
    const saved = localStorage.getItem("yachay-theme");
    if (saved === "dark") return true;
    if (saved === "light") return false;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  } catch {
    return false;
  }
}

/** Global dark-mode state, applied as a `dark` class on <html> and persisted. */
export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(getInitialDark);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("yachay-theme", dark ? "dark" : "light");
    } catch {
      // localStorage unavailable (private mode, etc.) — theme just won't persist.
    }
  }, [dark]);

  return (
    <ThemeContext.Provider value={{ dark, setDark, toggleDark: () => setDark((v) => !v) }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
