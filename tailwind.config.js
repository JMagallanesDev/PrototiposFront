/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  plugins: [
    // Custom "hoverable:" variant so hover effects only ever apply on
    // devices that actually support hovering (skips sticky-hover on touch).
    function ({ addVariant }) {
      addVariant("hoverable", "@media (hover: hover) and (pointer: fine) { &:hover }");
      addVariant(
        "group-hoverable",
        "@media (hover: hover) and (pointer: fine) { :merge(.group):hover & }"
      );
    },
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F5F0E6",
        crimson: "#A5182B",
        navy: "#1B2A4A",
        graytext: "#6B6660",
        gold: "#C9A24B",
        crimsondark: "#7A1220",
        andeangreen: "#2E7D5B",
        andeanpurple: "#7A4F9E",
        coral: "#D9683F",
        star: "#E6A817",
        footerbg: "#2E2419",
        footertext: "#E8E3DA",
        footermuted: "#9A928A",
        navydark: "#141C2E",
        eventblue: "#2B6CB0",
        eventorange: "#E0912F",
        eventred: "#D9534F",
      },
      fontFamily: {
        serif: ["Playfair Display", "Cormorant", "Georgia", "serif"],
        sans: ["Inter", "Poppins", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -10px rgba(27, 42, 74, 0.15)",
        pill: "0 8px 24px -6px rgba(165, 24, 43, 0.35)",
      },
      keyframes: {
        "bounce-soft": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
      },
      animation: {
        "bounce-soft": "bounce-soft 2s ease-in-out infinite",
      },
    },
  },
};
