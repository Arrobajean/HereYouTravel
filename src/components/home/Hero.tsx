import { Link } from "react-router-dom";
import Button from "@/components/Button";
import Flaps from "@/components/Flaps";
import Icon from "@/components/Icon";
import PlaneWindow from "@/components/PlaneWindow";
import { trips } from "@/data/trips";
import { useAisle } from "@/hooks/useAisle";
import { useTripFilters } from "@/hooks/useTripFilters";
import { money } from "@/lib/trips";

/** Portada: el pasillo del avión. Cada ventanilla es un destino y el panel dice cuál tienes delante. */
export default function Hero() {
  const { aisle, active, boarded, goTo } = useAisle();
  const { quoteSearch } = useTripFilters();
  const trip = trips[active];

  return (
    <section className="hero" aria-labelledby="portada">
      <div className="px-[var(--m)] lg:pr-0">
        <h1 id="portada" className="hero-word font-bold leading-none tracking-[-0.045em]">
          ¿Y si te vas a<span className="sr-only"> {trip.country}?</span>
        </h1>
        <div className="board mt-3 !rounded-2xl lg:mt-5 lg:!rounded-3xl">
          <Flaps text={`${trip.board}?`} length={11} intro />
        </div>
      </div>

      <ul ref={aisle} className="aisle" aria-label="Destinos">
        {trips.map(({ slug, country }, index) => (
          <li key={slug}>
            <button type="button" aria-pressed={index === active} aria-label={country} onClick={() => goTo(index)}>
              <PlaneWindow
                photo={slug}
                alt=""
                width="max(127px, 72svh - 328px)"
                wide="max(238px, 72svh - 170px)"
                eager={index === 0}
                open={!boarded ? 0 : index === active ? 1 : 0.42}
              />
            </button>
          </li>
        ))}
      </ul>

      <div className="px-[var(--m)] lg:pr-0">
        <p className="hidden min-h-[2lh] max-w-[34ch] text-xl leading-snug text-ink-soft lg:block">{trip.route}.</p>
        <p className="flex items-baseline justify-between gap-4 lg:mt-5 lg:justify-start lg:gap-7">
          <span className="whitespace-nowrap text-2xl font-bold tracking-[-0.03em] max-[359px]:text-xl lg:text-4xl">Desde {money(trip.price)}</span>
          <span className="whitespace-nowrap text-ink-soft max-[359px]:text-sm lg:text-xl">{trip.days} días con vuelos</span>
        </p>
        <div className="mt-3 flex items-center gap-2.5 lg:mt-8 lg:flex-wrap">
          <Button to={{ search: quoteSearch(trip.slug), hash: "#cotizador" }} icon="down" className="grow whitespace-nowrap lg:grow-0">Calcular mi precio</Button>
          <Link to={`/destinos/${trip.slug}`} className="link hidden px-4 lg:inline-flex">Ver el viaje</Link>
          <div className="hidden gap-2 lg:flex">
            <button type="button" aria-label="Destino anterior" disabled={active === 0} onClick={() => goTo(active - 1)} className="round"><Icon name="back" /></button>
            <button type="button" aria-label="Destino siguiente" disabled={active === trips.length - 1} onClick={() => goTo(active + 1)} className="round"><Icon name="arrow" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
