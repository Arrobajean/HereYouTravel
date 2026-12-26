import { included } from "@/data/home";

/** Dibujos de línea, como los de la tarjeta de seguridad del asiento. Van en el orden de `included`. */
const drawings = [
  // Vuelos
  "M8 62h112M22 48c18-3 58-12 78-22 6-3 14-1 12 4-1 3-5 5-9 6L30 54c-6 1-11-1-14-5l-6-9 6-1 8 6M58 40 40 18l8-1 26 17M70 47l10 13",
  // Hotel
  "M12 66V22M12 54h100v12M112 54V42c0-4-3-7-7-7H52v19M20 44a8 8 0 1 0 16 0 8 8 0 1 0-16 0M84 22c6 0 10-4 10-10 5 2 7 7 5 11-3 5-11 6-15-1",
  // Traslados
  "M10 56V26c0-4 3-7 7-7h62c4 0 8 2 10 5l12 16c10 1 17 5 17 12v4h-8M94 56H48M28 56H10M28 56a10 10 0 1 0 20 0 10 10 0 1 0-20 0M94 56a10 10 0 1 0 20 0 10 10 0 1 0-20 0M36 19v21h64M62 19v21",
  // Guía
  "M44 24a10 10 0 1 0 20 0 10 10 0 1 0-20 0M30 68V56c0-9 7-16 16-16h16c5 0 9-2 12-6l12-15M46 52v16M86 34V8l26 9-26 9",
  // Seguro
  "M64 14v-4M14 44a50 32 0 0 1 100 0c-6-6-14-6-20 0-8-7-22-7-30 0-8-7-22-7-30 0-6-6-14-6-20 0M64 44v18a8 8 0 0 1-16 0",
];

export default function Included() {
  return (
    <div data-in="" className="tray">
      <div className="card px-5 sm:px-10 lg:px-12">
        <ol className="safety">
          {included.map(([term, detail], index) => (
            <li key={term}>
              <svg viewBox="0 0 128 76" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d={drawings[index]} />
              </svg>
              <div>
                <h3 className="text-2xl font-bold leading-tight tracking-[-0.03em] lg:text-3xl">{term}</h3>
                <p className="mt-2 max-w-[38ch] text-lg leading-snug text-ink-soft">{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
