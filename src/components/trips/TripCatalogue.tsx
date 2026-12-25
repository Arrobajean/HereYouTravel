import { Link } from "react-router-dom";
import SelectField from "@/components/SelectField";
import { daysOptions, destinationOptions, priceOptions } from "@/components/trips/filterOptions";
import TripCard from "@/components/trips/TripCard";
import { experiences } from "@/data/experiences";
import { trips } from "@/data/trips";
import { useTripFilters } from "@/hooks/useTripFilters";

const styles = [
  { slug: "", label: "Todos" },
  ...experiences.filter(({ slug }) => trips.some((trip) => trip.styles.includes(slug))),
];

export default function TripCatalogue() {
  const { filters, results, search, setFilter, clearFilters } = useTripFilters();

  const quoteSearch = (slug: string) => {
    const params = new URLSearchParams(search);
    params.set("viaje", slug);
    return params.toString();
  };

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
        <fieldset>
          <legend className="font-semibold">Tipo de viaje</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {styles.map(({ slug, label }) => (
              <button
                key={label}
                type="button"
                aria-pressed={filters.tipo === slug}
                onClick={() => setFilter("tipo", slug)}
                className="min-h-12 rounded-full border border-[#8A7F75] bg-white px-5 font-medium transition-colors hover:border-ink aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white"
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:w-[36rem]">
          <div className="col-span-2 sm:col-span-1">
            <SelectField id="destino" label="Destino" value={filters.destino} options={destinationOptions} onChange={(value) => setFilter("destino", value)} />
          </div>
          <SelectField id="precio" label="Presupuesto" value={`${filters.precio || ""}`} options={priceOptions} onChange={(value) => setFilter("precio", value)} />
          <SelectField id="dias" label="Duración" value={`${filters.dias || ""}`} options={daysOptions} onChange={(value) => setFilter("dias", value)} />
        </div>
      </div>

      <div className="mt-6 flex min-h-11 flex-wrap items-center gap-x-5">
        <p role="status">{results.length === 1 ? "1 viaje" : `${results.length} viajes`}</p>
        {results.length < trips.length && (
          <button type="button" onClick={clearFilters} className="link">Quitar filtros</button>
        )}
      </div>

      {results.length ? (
        <ul className="mt-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((trip) => (
            <TripCard key={trip.slug} trip={trip} quoteSearch={quoteSearch(trip.slug)} />
          ))}
        </ul>
      ) : (
        <p className="panel mt-3 max-w-[60ch] text-lg leading-relaxed">
          Ningún viaje encaja con todo a la vez. Sube el presupuesto o los días, o{" "}
          <Link to="/contacto" className="font-semibold text-brand-deep underline underline-offset-4">cuéntanos qué buscas</Link>.
        </p>
      )}
    </>
  );
}
