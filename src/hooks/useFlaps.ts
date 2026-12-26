import { useEffect, useRef, useState } from "react";
import { flipPath, toCells } from "@/lib/flaps";

const STEP = 62;

interface Cell {
  char: string;
  prev: string;
  /** Cuántas veces ha girado; 0 = quieta desde el principio. */
  turn: number;
}

const still = (chars: string[]): Cell[] => chars.map((char) => ({ char, prev: char, turn: 0 }));

/** Hace girar las láminas hasta el texto nuevo. */
export function useFlaps(text: string, length: number, align: "left" | "right") {
  const [cells, setCells] = useState(() => still(toCells(text, length, align)));
  const current = useRef(cells);

  useEffect(() => {
    const show = (next: Cell[]) => {
      current.current = next;
      setCells(next);
    };
    const target = toCells(text, length, align);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      show(still(target));
      return;
    }

    const paths = target.map((to, index) => flipPath(current.current[index]?.char ?? " ", to, index));
    const start = (index: number) => Math.floor(index * 0.6);
    const last = Math.max(...paths.map((path, index) => (path.length ? start(index) + path.length : 0)));
    if (!last) return;

    let tick = 0;
    const timer = setInterval(() => {
      show(
        current.current.map((cell, index) => {
          const char = paths[index][tick - start(index)];
          return char === undefined ? cell : { char, prev: cell.char, turn: cell.turn + 1 };
        }),
      );
      tick += 1;
      if (tick >= last) clearInterval(timer);
    }, STEP);
    return () => clearInterval(timer);
  }, [text, length, align]);

  return cells;
}
