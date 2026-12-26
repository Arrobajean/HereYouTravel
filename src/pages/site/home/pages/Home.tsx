import { Link } from "react-router-dom";
import ExperienceTiles from "@/components/ExperienceTiles";
import FaqList from "@/components/FaqList";
import Hero from "@/components/home/Hero";
import Included from "@/components/home/Included";
import PostCard from "@/components/PostCard";
import Seo from "@/components/Seo";
import QuoteSection from "@/components/trips/QuoteSection";
import TripCatalogue from "@/components/trips/TripCatalogue";
import { blogPosts } from "@/data/blog";
import { experiences } from "@/data/experiences";
import { faqs } from "@/data/home";

export default function Home() {
  return (
    <>
      <Seo
        title="Agencia de viajes en Miami"
        description="Viajes a Japón, Perú, Tailandia, Turquía, Egipto y República Dominicana desde Miami. Filtra el catálogo y calcula tu precio al momento."
      />
      <Hero />

      <section id="viajes" className="wrap pt-16 md:pt-24">
        <h2 className="title mb-7 md:mb-10">Seis viajes desde Miami</h2>
        <TripCatalogue />
      </section>

      <div className="wrap air">
        <QuoteSection />
      </div>

      <section className="wrap air">
        <h2 className="title mb-10 md:mb-16">Cuatro formas de viajar</h2>
        <ExperienceTiles experiences={experiences} />
      </section>

      <section className="wrap air">
        <h2 className="title mb-8 max-w-[14ch] md:mb-12">Todo esto va en el precio</h2>
        <Included />
      </section>

      <section className="wrap air grid gap-9 lg:grid-cols-[1fr_1.6fr] lg:gap-[6vw]">
        <h2 className="title">Antes de reservar</h2>
        <FaqList faqs={faqs} />
      </section>

      <section className="wrap air">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 md:mb-14">
          <h2 className="title">Para leer en el vuelo</h2>
          <Link to="/blog" className="link">Ver todos los artículos</Link>
        </div>
        <ul className="grid gap-9 md:grid-cols-[1.35fr_1fr_1fr] md:gap-8">
          {blogPosts.map((post) => <PostCard key={post.slug} post={post} />)}
        </ul>
      </section>
    </>
  );
}
