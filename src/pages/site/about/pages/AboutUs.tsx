import { Link } from "react-router-dom";
import PageTitle from "@/components/PageTitle";
import Photo from "@/components/Photo";
import Seo from "@/components/Seo";
import { company } from "@/data/company";

const ways = [
  ["Una persona por viaje", "Quien te prepara el itinerario es quien te contesta al teléfono cuando estás fuera."],
  ["El precio, por delante", "Lo ves en la web antes de darnos tus datos. Si cambia al cerrar los vuelos, te decimos por qué."],
  ["Todo en español", "En la oficina, por teléfono y con los guías en el destino."],
];

export default function AboutUs() {
  return (
    <>
      <Seo title="Nosotros" description="Agencia de viajes en Coral Gables, Miami. Viajes en grupo y a medida, bodas en Punta Cana y reunificación familiar." />
      <div className="wrap pb-20 pt-32 md:pb-32 md:pt-40">
        <PageTitle title="Una agencia de barrio con vuelos a medio mundo">
          Estamos en Coral Gables. Empezamos buscando vuelos para familias que querían volver a verse, y de ahí salieron los viajes en grupo, las bodas y los itinerarios a medida.
        </PageTitle>
        <Photo name="miami-playa" sizes="(min-width: 1320px) 1260px, 100vw" loading="eager" className="mt-12 aspect-[4/3] w-full rounded-2xl object-cover md:aspect-[21/9]" />

        <section className="mt-20 grid gap-9 md:mt-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2 className="title">Cómo trabajamos</h2>
          <dl className="border-t border-line">
            {ways.map(([title, text]) => (
              <div key={title} className="border-b border-line py-6">
                <dt className="font-heading text-xl font-bold">{title}</dt>
                <dd className="mt-2 max-w-[60ch] text-lg leading-relaxed text-ink-soft">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-20 grid gap-9 md:mt-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2 className="title">Ven a vernos</h2>
          <div className="text-lg leading-relaxed">
            <address className="not-italic">{company.address}</address>
            {company.hours.map((line) => <p key={line}>{line}</p>)}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contacto" className="btn btn-brand">Cuéntanos tu viaje</Link>
              <Link to="/destinos" className="btn btn-line">Ver los viajes</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
