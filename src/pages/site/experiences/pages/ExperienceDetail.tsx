import { Link, Navigate, useParams } from "react-router-dom";
import Button from "@/components/Button";
import CheckList from "@/components/CheckList";
import FaqList from "@/components/FaqList";
import Icon from "@/components/Icon";
import Seo from "@/components/Seo";
import BoardRow from "@/components/trips/BoardRow";
import QuoteSection from "@/components/trips/QuoteSection";
import WindowHeader from "@/components/WindowHeader";
import { findExperience } from "@/data/experiences";
import { trips } from "@/data/trips";

export default function ExperienceDetail() {
  const experience = findExperience(useParams().slug);
  if (!experience) return <Navigate to="/experiencias" replace />;

  const matching = trips.filter((trip) => trip.styles.includes(experience.slug));

  return (
    <>
      <Seo title={experience.title} description={experience.description} />
      <WindowHeader photo={experience.photo} title={experience.title} tagline={experience.tagline}>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Button to="/contacto">Cuéntanos tu viaje</Button>
          <Link to="/experiencias" className="link"><Icon name="back" /> Todas las experiencias</Link>
        </div>
      </WindowHeader>

      <div className="wrap">
        <div className="grid gap-12 pt-16 md:pt-24 lg:grid-cols-[1.4fr_1fr] lg:gap-[6vw]">
          <p className="max-w-[36ch] text-[clamp(1.4rem,2.6vw,2.25rem)] font-bold leading-[1.22] tracking-[-0.03em]">{experience.description}</p>
          <section data-in="" className="tray self-start">
            <div className="card p-6 sm:p-9">
              <h2 className="mb-5 text-2xl font-bold tracking-[-0.03em]">Qué incluye</h2>
              <CheckList items={experience.included} />
            </div>
          </section>
        </div>

        <section className="air">
          <h2 className="title mb-9 md:mb-14">Cómo se organiza</h2>
          <ol className="grid gap-x-[6vw] gap-y-10 md:grid-cols-2 md:gap-y-16">
            {experience.steps.map(({ title, description }, index) => (
              <li key={title} data-in="" className="grid grid-cols-[4rem_1fr] gap-x-5 md:even:mt-20 md:grid-cols-[7rem_1fr] md:gap-x-7">
                <span aria-hidden className="text-7xl font-bold leading-[0.8] tracking-[-0.06em] text-brand md:text-9xl md:leading-[0.8]">{index + 1}</span>
                <div>
                  <h3 className="text-2xl font-bold leading-[1.1] tracking-[-0.03em] md:text-3xl">{title}</h3>
                  <p className="mt-2 max-w-[38ch] text-lg leading-snug text-ink-soft">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {matching.length === 1 && <div className="air"><QuoteSection trip={matching[0]} /></div>}

        {matching.length > 1 && (
          <section className="air">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 md:mb-12">
              <h2 className="title">Viajes para elegir</h2>
              <Link to={`/destinos?tipo=${experience.slug}`} className="link">Filtrarlos en el catálogo</Link>
            </div>
            <div className="board">
              <ul className="board-face">
                {matching.map((trip) => (
                  <BoardRow key={trip.slug} trip={trip} quotePath="/destinos" quoteSearch={(slug) => `tipo=${experience.slug}&viaje=${slug}`} />
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="air grid gap-9 lg:grid-cols-[1fr_1.6fr] lg:gap-[6vw]">
          <h2 className="title">Preguntas frecuentes</h2>
          <FaqList faqs={experience.faqs} />
        </section>
      </div>
    </>
  );
}
