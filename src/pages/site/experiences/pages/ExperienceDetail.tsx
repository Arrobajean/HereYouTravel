import { ArrowLeft } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import CheckList from "@/components/CheckList";
import FaqList from "@/components/FaqList";
import PhotoHeader from "@/components/PhotoHeader";
import Seo from "@/components/Seo";
import QuoteSection from "@/components/trips/QuoteSection";
import TripCard from "@/components/trips/TripCard";
import { findExperience } from "@/data/experiences";
import { trips } from "@/data/trips";

export default function ExperienceDetail() {
  const experience = findExperience(useParams().slug);
  if (!experience) return <Navigate to="/experiencias" replace />;

  const matching = trips.filter((trip) => trip.styles.includes(experience.slug));

  return (
    <>
      <Seo title={experience.title} description={experience.description} />
      <PhotoHeader photo={experience.photo} title={experience.title}>{experience.tagline}</PhotoHeader>

      <div className="wrap pb-20 pt-6 md:pb-32">
        <Link to="/experiencias" className="link"><ArrowLeft aria-hidden className="size-4" /> Todas las experiencias</Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <div>
            <p className="max-w-[60ch] text-xl leading-relaxed md:text-2xl md:leading-relaxed">{experience.description}</p>
            <Link to="/contacto" className="btn btn-brand mt-8">Cuéntanos tu viaje</Link>
          </div>
          <section className="panel self-start">
            <h2 className="mb-5 text-xl font-bold">Qué incluye</h2>
            <CheckList items={experience.included} />
          </section>
        </div>

        <section className="mt-20 md:mt-28">
          <h2 className="title">Cómo se organiza</h2>
          <ol className="mt-9 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {experience.steps.map(({ title, description }, index) => (
              <li key={title} className="border-t-2 border-brand pt-4">
                <h3 className="text-lg font-bold">{index + 1}. {title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{description}</p>
              </li>
            ))}
          </ol>
        </section>

        {matching.length === 1 && <div className="mt-20 md:mt-28"><QuoteSection trip={matching[0]} /></div>}

        {matching.length > 1 && (
          <section className="mt-20 md:mt-28">
            <div className="mb-9 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
              <h2 className="title">Viajes para elegir</h2>
              <Link to={`/destinos?tipo=${experience.slug}`} className="link">{matching.length > 3 ? `Ver los ${matching.length} en el catálogo` : "Ver en el catálogo"}</Link>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {matching.slice(0, 3).map((trip) => <TripCard key={trip.slug} trip={trip} quotePath="/destinos" quoteSearch={`tipo=${experience.slug}&viaje=${trip.slug}`} />)}
            </ul>
          </section>
        )}

        <section className="mt-20 grid gap-9 md:mt-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2 className="title">Preguntas frecuentes</h2>
          <FaqList faqs={experience.faqs} />
        </section>
      </div>
    </>
  );
}
