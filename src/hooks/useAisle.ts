import { useEffect, useRef, useState } from "react";

/** Fila de ventanillas que se recorre con el dedo: dice cuál tienes delante y lleva a otra. */
export function useAisle() {
  const aisle = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [boarded, setBoarded] = useState(false);

  useEffect(() => {
    const list = aisle.current;
    if (!list) return;
    const windows = [...list.children];
    // Una franja estrecha donde se para la ventanilla elegida.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(({ isIntersecting, target }) => isIntersecting && setActive(windows.indexOf(target))),
      { root: list, rootMargin: "0px -80% 0px -18%" },
    );
    windows.forEach((item) => observer.observe(item));
    const timer = setTimeout(() => setBoarded(true), 120);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  const goTo = (index: number) => {
    const list = aisle.current;
    const item = list?.children[index] as HTMLElement | undefined;
    if (!list || !item) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({
      left: item.offsetLeft - (list.children[0] as HTMLElement).offsetLeft,
      behavior: calm ? "auto" : "smooth",
    });
  };

  return { aisle, active, boarded, goTo };
}
