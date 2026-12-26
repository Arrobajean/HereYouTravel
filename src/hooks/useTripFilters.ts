import { useSearchParams } from "react-router-dom";
import { trips } from "@/data/trips";
import { filterTrips, readFilters, type TripFilters } from "@/lib/trips";

/** Los filtros viven en la dirección, así que una búsqueda se puede enlazar. */
export function useTripFilters() {
  const [params, setParams] = useSearchParams();
  const filters = readFilters(params);

  const update = (changes: Partial<Record<keyof TripFilters | "viaje", string>>) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        for (const [name, value] of Object.entries(changes)) {
          if (value) next.set(name, value);
          else next.delete(name);
        }
        return next;
      },
      { replace: true, preventScrollReset: true },
    );

  return {
    filters,
    results: filterTrips(trips, filters),
    /** Los filtros de ahora con ese viaje elegido, para que el panel no cambie al cotizar. */
    quoteSearch: (slug: string) => {
      const next = new URLSearchParams(params);
      next.set("viaje", slug);
      return next.toString();
    },
    setFilter: (name: keyof TripFilters, value: string) => update({ [name]: value }),
    clearFilters: () => update({ destino: "", tipo: "", precio: "", dias: "" }),
  };
}
