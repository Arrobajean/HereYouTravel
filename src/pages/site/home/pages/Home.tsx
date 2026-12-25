import { Link } from "react-router-dom";
import ExperienceTiles from "@/components/ExperienceTiles";
import FaqList from "@/components/FaqList";
import Hero from "@/components/home/Hero";
import PostCard from "@/components/PostCard";
import Seo from "@/components/Seo";
import QuoteSection from "@/components/trips/QuoteSection";
import TripCatalogue from "@/components/trips/TripCatalogue";
import { blogPosts } from "@/data/blog";
import { experiences } from "@/data/experiences";
import { faqs, included, reviews } from "@/data/home";

export default function Home() {
  return (
    <>
      <Seo
        title="Agencia de viajes en Miami"
        description="Viajes a Japón, Perú, Tailandia, Turquía, Egipto y República Dominicana desde Miami. Filtra el catálogo y calcula tu precio al momento."
      />
      <Hero />

      <section id="viajes" className="wrap pt-20 md:pt-28">
        <h2 className="title mb-9">Nuestros viajes</h2>
        <TripCatalogue />
      </section>

      <div className="wrap pt-14 md:pt-20">
        <QuoteSection />
      </div>

      <section className="wrap pt-20 md:pt-32">
        <h2 className="title mb-9">Cuatro formas de viajar</h2>
        <ExperienceTiles experiences={experiences} />
      </section>

      <section className="wrap pt-20 md:pt-32">
        <h2 className="title">Qué lleva el precio</h2>
        <dl className="mt-9 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
          {included.map(([term, detail]) => (
            <div key={term} className="border-t-2 border-brand pb-7 pt-4">
              <dt className="font-heading text-xl font-bold">{term}</dt>
              <dd className="mt-2 leading-relaxed text-ink-soft">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap pt-20 md:pt-32">
        <h2 className="title mb-10">Opiniones de ejemplo</h2>
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          {reviews.map(({ text, name, trip }) => (
            <figure key={name} className="flex flex-col">
              <blockquote className="text-xl leading-relaxed">«{text}»</blockquote>
              <figcaption className="mt-5 text-ink-soft">
                <span className="block font-semibold text-ink">{name}</span>
                {trip}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="wrap grid gap-9 pt-20 md:pt-32 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <h2 className="title">Preguntas antes de reservar</h2>
        <FaqList faqs={faqs} />
      </section>

      <section className="wrap py-20 md:py-32">
        <div className="mb-9 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 className="title">Del blog</h2>
          <Link to="/blog" className="link">Ver todos los artículos</Link>
        </div>
        <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
          {blogPosts.map((post) => <PostCard key={post.slug} post={post} />)}
        </ul>
      </section>
    </>
  );
}
