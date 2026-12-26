import { Link, Navigate, useParams } from "react-router-dom";
import Button from "@/components/Button";
import CheckList from "@/components/CheckList";
import Icon from "@/components/Icon";
import Seo from "@/components/Seo";
import DayByDay from "@/components/trips/DayByDay";
import QuoteSection from "@/components/trips/QuoteSection";
import WindowHeader from "@/components/WindowHeader";
import { findTrip, trips } from "@/data/trips";
import { money } from "@/lib/trips";

export default function DestinationDetail() {
  const trip = findTrip(useParams().slug);
  if (!trip) return <Navigate to="/destinos" replace />;
  const next = trips[(trips.indexOf(trip) + 1) % trips.length];

  return (
    <>
      <Seo title={`Viaje a ${trip.country}`} description={`${trip.route}. ${trip.days} días desde ${money(trip.price)} por persona, con vuelos desde Miami.`} />
      <WindowHeader photo={trip.slug} title={trip.country} tagline={trip.route}>
        <p className="flex flex-wrap items-baseline gap-x-5">
          <span className="text-4xl font-bold tracking-[-0.035em] md:text-5xl">Desde {money(trip.price)}</span>
          <span className="text-lg text-ink-soft">{trip.days} días, por persona</span>
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Button to={{ hash: "#cotizador" }} icon="down">Calcular mi precio</Button>
          <Link to="/destinos" className="link"><Icon name="back" /> Todos los viajes</Link>
        </div>
      </WindowHeader>

      <div className="wrap">
        <p className="max-w-[34ch] pt-16 text-[clamp(1.6rem,3.4vw,3rem)] font-bold leading-[1.16] tracking-[-0.035em] md:pt-24">{trip.description}</p>
        <p className="mt-7 max-w-[60ch] text-lg leading-relaxed text-ink-soft">Lo que más gusta: {trip.highlights.join(", ")}.</p>

        <div className="air"><DayByDay key={trip.slug} itinerary={trip.itinerary} /></div>

        <div className="air">
          <div data-in="" className="tray">
            <div className="card grid gap-x-14 gap-y-10 p-6 sm:p-10 md:grid-cols-[1.5fr_1fr] lg:p-14">
              <section>
                <h2 className="mb-6 text-3xl font-bold tracking-[-0.03em]">Incluye</h2>
                <CheckList items={trip.included} />
              </section>
              <section>
                <h2 className="mb-6 text-3xl font-bold tracking-[-0.03em]">No incluye</h2>
                <CheckList items={trip.notIncluded} excluded />
              </section>
            </div>
          </div>
        </div>

        <div className="air"><QuoteSection key={trip.slug} trip={trip} /></div>

        <p className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 text-2xl font-bold tracking-[-0.03em] md:mt-20 md:text-4xl">
          ¿Y si te vas a {next.country}? <Button to={`/destinos/${next.slug}`} tone="white" className="text-base tracking-normal">Ver ese viaje</Button>
        </p>
      </div>
    </>
  );
}
