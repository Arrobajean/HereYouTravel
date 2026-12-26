const paths = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  back: "M19 12H5M11 6l-6 6 6 6",
  down: "M12 5v14M6 13l6 6 6-6",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  check: "M4.5 12.5l5 5 10-11",
  cross: "M6 6l12 12M18 6L6 18",
  plane: "M10.5 13.5 3 11.2l1.4-1.4 7.2.6 4.6-4.6c.9-.9 2.3-1.3 2.9-.7.6.6.2 2-.7 2.9l-4.6 4.6.6 7.2-1.4 1.4-2.5-7.7Zm0 0L7 17l-2.6-.4-1 1L6 19l1.4 2.6 1-1L8 18",
};

/** Iconos de trazo fino, en línea. */
export default function Icon({ name, className = "size-5" }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d={paths[name]} />
    </svg>
  );
}
