import { Link } from "react-router-dom";
import Button from "@/components/Button";
import Flaps from "@/components/Flaps";
import PlaneWindow from "@/components/PlaneWindow";
import type { Trip } from "@/data/trips";
import { money } from "@/lib/trips";

interface BoardRowProps {
  /** Sin viaje, la fila se queda en blanco, como en un panel de verdad. */
  trip?: Trip;
  /** Texto de una fila sin viaje. */
  blank?: string;
  /** Página con el cotizador; por defecto, la actual. */
  quotePath?: string;
  quoteSearch: (slug: string) => string;
}

export default function BoardRow({ trip, blank = "", quotePath, quoteSearch }: BoardRowProps) {
  return (
    <li className="slot" aria-hidden={!trip}>
      <h3 className="slot-name">
        {trip ? (
          <Link to={`/destinos/${trip.slug}`} className="block after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-4">
            <Flaps text={trip.board} length={10} intro />
            <span className="sr-only">{trip.country}</span>
          </Link>
        ) : (
          <Flaps text={blank} length={10} />
        )}
      </h3>
      {trip && (
        <>
          <PlaneWindow key={trip.slug} photo={trip.slug} alt="" width="60px" opening className="slot-photo" />
          <p className="slot-route leading-snug text-white/75">{trip.route}</p>
          <p className="slot-facts whitespace-nowrap leading-tight">
            <span className="block text-sm text-white/75">{trip.days} días desde</span>
            <span className="text-2xl font-bold tabular-nums tracking-[-0.03em] lg:text-3xl">{money(trip.price)}</span>
          </p>
          <Button
            to={{ pathname: quotePath, search: quoteSearch(trip.slug), hash: "#cotizador" }}
            aria-label={`Cotizar viaje a ${trip.country}`}
            icon="down"
            className="slot-go z-10"
          >
            Cotizar
          </Button>
        </>
      )}
    </li>
  );
}
