import { ArrowLeft } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import CheckList from "@/components/CheckList";
import PhotoHeader from "@/components/PhotoHeader";
import Seo from "@/components/Seo";
import QuoteSection from "@/components/trips/QuoteSection";
import { findTrip } from "@/data/trips";
import { money } from "@/lib/trips";

export default function DestinationDetail() {
  const trip = findTrip(useParams().slug);
  if (!trip) return <Navigate to="/destinos" replace />;

  return (
    <>
      <Seo title={`Viaje a ${trip.country}`} description={`${trip.route}. ${trip.days} días desde ${money(trip.price)} por persona, con vuelos desde Miami.`} />
      <PhotoHeader photo={trip.slug} title={trip.country}>{trip.route}</PhotoHeader>

      <div className="wrap pb-20 pt-6 md:pb-32">
        <Link to="/destinos" className="link"><ArrowLeft aria-hidden className="size-4" /> Todos los viajes</Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <p className="max-w-[60ch] text-xl leading-relaxed md:text-2xl md:leading-relaxed">{trip.description}</p>
          <div>
            <p className="leading-tight">
              <span className="text-ink-soft">{trip.days} días, por persona desde</span>
              <span className="mt-1 block font-heading text-5xl font-extrabold tabular-nums tracking-[-0.03em]">{money(trip.price)}</span>
            </p>
            <a href="#cotizador" className="btn btn-brand mt-5">Calcular mi precio</a>
          </div>
        </div>

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <section>
            <h2 className="title">Día a día</h2>
            <ol className="mt-8 border-t border-line">
              {trip.itinerary.map(([title, plan], index) => (
                <li key={title} className="grid grid-cols-[4.5rem_1fr] gap-x-4 border-b border-line py-5 sm:grid-cols-[6rem_1fr]">
                  <span className="pt-0.5 font-semibold tabular-nums text-brand-deep">Día {index + 1}</span>
                  <div>
                    <h3 className="text-lg font-bold">{title}</h3>
                    <p className="mt-1 leading-relaxed text-ink-soft">{plan}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start">
            <section className="panel">
              <h2 className="mb-5 text-xl font-bold">Incluye</h2>
              <CheckList items={trip.included} />
              <h2 className="mb-5 mt-9 text-xl font-bold">No incluye</h2>
              <CheckList items={trip.notIncluded} excluded />
            </section>
            <section>
              <h2 className="text-xl font-bold">Lo que más gusta</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{trip.highlights.join(", ")}.</p>
            </section>
          </aside>
        </div>

        <div className="mt-16 md:mt-24"><QuoteSection key={trip.slug} trip={trip} /></div>
      </div>
    </>
  );
}
