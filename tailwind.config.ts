import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Montserrat", "sans-serif"],
        sans: ["Roboto", "sans-serif"],
      },
      colors: {
        sand: "#EDE5DE",
        ink: { DEFAULT: "#1C1917", soft: "#57504A" },
        line: "#CFC3B8",
        /** Rojo de la marca: fondo de botones; `deep` para texto sobre claro. */
        brand: { DEFAULT: "#DC2626", deep: "#B91C1C" },
      },
    },
  },
  plugins: [],
} satisfies Config;
