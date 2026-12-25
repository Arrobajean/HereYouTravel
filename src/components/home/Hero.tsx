import { Search } from "lucide-react";
import { Link } from "react-router-dom";
import Photo from "@/components/Photo";
import SelectField from "@/components/SelectField";
import { daysOptions, destinationOptions, priceOptions } from "@/components/trips/filterOptions";
import { findTrip } from "@/data/trips";
import { useTripFilters } from "@/hooks/useTripFilters";

/** Portada con buscador: la foto es la del destino elegido y el botón dice cuántos viajes quedan. */
export default function Hero() {
  const { filters, results, search, setFilter } = useTripFilters();
  const trip = findTrip(filters.destino);

  return (
    <div className="relative flex min-h-[min(100svh,56rem)] items-end overflow-hidden bg-ink">
      <Photo
        name={trip?.slug ?? "estambul"}
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover"
      />
      {/* Velos para que el texto se lea sobre cualquiera de las siete fotos. */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/65 to-black/10 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/50 lg:to-black/10" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/75 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent" />
      <div className="wrap relative grid gap-9 pb-24 pt-28 text-white lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16 lg:pb-28">
        <div>
          <h1 className="text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-7xl">
            Elige viaje y mira el precio al momento
          </h1>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed lg:text-xl">
            Somos una agencia de Miami con seis viajes preparados, con vuelos, hotel y seguro. Pide tu itinerario sin salir de la página.
          </p>
        </div>
        <div className="rounded-2xl bg-white p-5 text-ink sm:p-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <SelectField id="buscar-destino" label="¿A dónde?" value={filters.destino} options={destinationOptions} onChange={(value) => setFilter("destino", value)} />
            </div>
            <SelectField id="buscar-precio" label="Presupuesto" value={`${filters.precio || ""}`} options={priceOptions} onChange={(value) => setFilter("precio", value)} />
            <SelectField id="buscar-dias" label="Duración" value={`${filters.dias || ""}`} options={daysOptions} onChange={(value) => setFilter("dias", value)} />
          </div>
          <Link to={{ search, hash: "#viajes" }} className="btn btn-brand mt-5 w-full">
            <Search aria-hidden className="size-5" />
            <span aria-live="polite">
              {results.length === 0 ? "Ningún viaje encaja" : results.length === 1 ? "Ver el viaje" : `Ver ${results.length} viajes`}
            </span>
          </Link>
        </div>
      </div>
      <p className="absolute bottom-6 right-5 text-sm font-medium text-white sm:right-8">{trip?.country ?? "Estambul, Turquía"}</p>
    </div>
  );
}
