import { Link } from "react-router-dom";
import BlankSelect from "@/components/trips/BlankSelect";
import BoardRow from "@/components/trips/BoardRow";
import { daysOptions, destinationOptions, priceOptions, styleOptions } from "@/components/trips/filterOptions";
import { trips } from "@/data/trips";
import { useTripFilters } from "@/hooks/useTripFilters";

/** Panel de salidas: siempre las mismas filas. Al filtrar, los viajes que encajan suben y el resto se queda en blanco. */
export default function TripCatalogue() {
  const { filters, results, quoteSearch, setFilter, clearFilters } = useTripFilters();
  const empty = results.length === 0;

  return (
    <>
      <fieldset className="flex flex-wrap items-center gap-x-3 gap-y-2.5 text-xl leading-snug max-[359px]:text-lg sm:text-2xl lg:text-[1.75rem]">
        <legend className="sr-only">Filtrar los viajes</legend>
        <span>Quiero ir</span>
        <BlankSelect label="Destino" value={filters.destino} options={destinationOptions} onChange={(value) => setFilter("destino", value)} />
        <BlankSelect label="Tipo de viaje" value={filters.tipo} options={styleOptions} onChange={(value) => setFilter("tipo", value)} />
        <BlankSelect label="Presupuesto por persona" value={`${filters.precio || ""}`} options={priceOptions} onChange={(value) => setFilter("precio", value)} />
        <span className="flex max-w-full items-center gap-3">
          durante
          <BlankSelect label="Duración" value={`${filters.dias || ""}`} options={daysOptions} onChange={(value) => setFilter("dias", value)} />
        </span>
      </fieldset>

      <div className="mt-5 flex min-h-12 flex-wrap items-center gap-x-5">
        <p role="status">
          {empty ? (
            <>
              Ningún viaje encaja con todo a la vez.{" "}
              <Link to="/contacto" className="link">Cuéntanos qué buscas</Link>
            </>
          ) : results.length === 1 ? "1 viaje" : `${results.length} viajes`}
        </p>
        {results.length < trips.length && (
          <button type="button" onClick={clearFilters} className="link">Quitar filtros</button>
        )}
      </div>

      <div className="board mt-4">
        <ul className="board-face">
          {trips.map((_, index) => (
            <BoardRow key={index} trip={results[index]} blank={empty && index === 0 ? "Sin viajes" : ""} quoteSearch={quoteSearch} />
          ))}
        </ul>
      </div>
    </>
  );
}
