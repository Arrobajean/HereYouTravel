import { Link } from "react-router-dom";
import Photo from "@/components/Photo";
import type { Trip } from "@/data/trips";
import { money } from "@/lib/trips";

interface TripCardProps {
  trip: Trip;
  /** Página con el cotizador; por defecto, la actual. */
  quotePath?: string;
  /** Búsqueda con los filtros y el viaje elegido, para que el catálogo no cambie al cotizar. */
  quoteSearch: string;
}

export default function TripCard({ trip, quotePath, quoteSearch }: TripCardProps) {
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-2xl bg-white">
      <div className="aspect-[16/10] overflow-hidden sm:aspect-[4/3]">
        <Photo
          name={trip.slug}
          alt=""
          sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex grow flex-col p-6">
        <h3 className="text-2xl font-bold tracking-[-0.01em]">
          <Link to={`/destinos/${trip.slug}`} className="after:absolute after:inset-0">{trip.country}</Link>
        </h3>
        <p className="mt-1.5 leading-snug text-ink-soft">{trip.route}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-3 pt-5">
          <p className="leading-tight">
            <span className="text-ink-soft">{trip.days} días desde</span>
            <span className="block font-heading text-2xl font-bold tabular-nums">{money(trip.price)}</span>
          </p>
          <Link
            to={{ pathname: quotePath, search: quoteSearch, hash: "#cotizador" }}
            aria-label={`Cotizar viaje a ${trip.country}`}
            className="btn btn-brand relative z-10 px-6"
          >
            Cotizar
          </Link>
        </div>
      </div>
    </li>
  );
}
