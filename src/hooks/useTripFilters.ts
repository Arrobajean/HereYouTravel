import { useSearchParams } from "react-router-dom";
import { trips } from "@/data/trips";
import { filterTrips, readFilters, type TripFilters } from "@/lib/trips";

/** Los filtros viven en la dirección: la portada y el catálogo los comparten y se pueden enlazar. */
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
    search: params.toString(),
    setFilter: (name: keyof TripFilters, value: string) => update({ [name]: value }),
    clearFilters: () => update({ destino: "", tipo: "", precio: "", dias: "" }),
  };
}
