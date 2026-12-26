import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["B612", "sans-serif"],
      },
      colors: {
        /** Pared de la cabina: el fondo de toda la web. */
        cabin: "#E6EAEB",
        ink: { DEFAULT: "#17191B", soft: "#4A5256", faint: "#5C666B" },
        /** Rojo de la marca: fondo de botones; `deep` para texto sobre claro. */
        brand: { DEFAULT: "#DC2626", deep: "#B91C1C" },
      },
    },
  },
  plugins: [],
} satisfies Config;
