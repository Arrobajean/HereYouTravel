import type { CSSProperties } from "react";
import Button from "@/components/Button";
import PageTitle from "@/components/PageTitle";
import PlaneWindow from "@/components/PlaneWindow";
import Seo from "@/components/Seo";
import { company } from "@/data/company";
import type { PhotoName } from "@/data/photos";

const ways = [
  ["Una persona por viaje", "Quien te prepara el itinerario es quien te contesta al teléfono cuando estás fuera."],
  ["El precio, por delante", "Lo ves en la web antes de darnos tus datos. Si cambia al cerrar los vuelos, te decimos por qué."],
  ["Todo en español", "En la oficina, por teléfono y con los guías en el destino."],
];

/** Tres asientos seguidos: dos vistas de Miami y la primera ruta de la agencia, con la persiana a medias. */
const seats: [PhotoName, number][] = [["miami-playa", 1], ["miami", 1], ["republica-dominicana", 0.6]];

export default function AboutUs() {
  return (
    <>
      <Seo title="Nosotros" description="Agencia de viajes en Coral Gables, Miami. Viajes en grupo y a medida, bodas en Punta Cana y reunificación familiar." />
      <div className="wrap pt-28 md:pt-40">
        <PageTitle title="Una agencia de barrio con vuelos a medio mundo">
          Estamos en Coral Gables. Empezamos buscando vuelos para familias que querían volver a verse, y de ahí salieron los viajes en grupo, las bodas y los itinerarios a medida.
        </PageTitle>
        <div className="mt-12 grid grid-cols-3 gap-[4vw] md:mt-20 md:max-w-[1000px]">
          {seats.map(([photo, open]) => <PlaneWindow key={photo} photo={photo} open={open} opening eager width="30vw" wide="306px" />)}
        </div>

        <section className="air grid gap-9 lg:grid-cols-[1fr_1.6fr] lg:gap-[6vw]">
          <h2 className="title">Cómo trabajamos</h2>
          <dl className="space-y-10 md:space-y-14">
            {ways.map(([title, text], index) => (
              <div key={title} data-in="" style={{ "--wait": `${index * 80}ms` } as CSSProperties}>
                <dt className="text-3xl font-bold leading-[1.08] tracking-[-0.035em] md:text-5xl">{title}</dt>
                <dd className="mt-3 max-w-[46ch] text-lg leading-snug text-ink-soft md:text-xl md:leading-snug">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="air grid gap-7 lg:grid-cols-[1fr_1.6fr] lg:gap-[6vw]">
          <h2 className="title">Ven a vernos</h2>
          <div className="text-xl leading-relaxed">
            <address className="font-bold not-italic">{company.address}</address>
            {company.hours.map((line) => <p key={line}>{line}</p>)}
            <Button to="/destinos" className="mt-8 text-base">Ver los viajes</Button>
          </div>
        </section>
      </div>
    </>
  );
}
