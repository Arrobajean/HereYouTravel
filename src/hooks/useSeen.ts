import { useEffect, useRef, useState } from "react";

/** Avisa la primera vez que el elemento entra en pantalla. */
export function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (!isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      // Arriba sin límite: si se baja de golpe, lo que queda por encima también cuenta.
      { rootMargin: "100000px 0px -8% 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, seen };
}
