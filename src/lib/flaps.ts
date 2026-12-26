/** Láminas de un panel de salidas: qué letra va en cada una y por cuáles pasa al cambiar. */
export function toCells(text: string, length: number, align: "left" | "right" = "left") {
  const letters = [...text.toUpperCase()].slice(0, length);
  const blanks = Array<string>(length - letters.length).fill(" ");
  return align === "right" ? [...blanks, ...letters] : [...letters, ...blanks];
}

const LETTERS = "ABCDEFGHIJKLMNOPRSTUVYZ";
const DIGITS = "0123456789";

/** Vacío si la lámina ya está en su sitio; si no, acaba siempre en `to`. */
export function flipPath(from: string, to: string, index: number) {
  if (from === to) return [];
  // Al vaciarse, o al pasar a la cifra de al lado (un contador), basta un giro.
  if (to === " " || Math.abs(Number(to) - Number(from)) === 1) return [to];
  const wheel = /[0-9]/.test(to) ? DIGITS : LETTERS;
  const turns = 2 + (index % 3);
  return [...Array.from({ length: turns }, (_, turn) => wheel[(index * 7 + turn * 5) % wheel.length]), to];
}
