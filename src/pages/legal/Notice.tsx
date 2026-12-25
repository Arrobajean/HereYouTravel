import PageTitle from "@/components/PageTitle";
import Seo from "@/components/Seo";
import { DEMO_CASE_URL } from "@/lib/demo";

const points = [
  ["Quién la ha hecho", "404studios, como ejemplo de lo que puede tener una agencia de viajes."],
  ["Qué es de muestra", "Los viajes, los precios, las fechas, las opiniones y los datos de contacto. No se puede comprar nada."],
  ["Qué pasa con tus datos", "Nada: los formularios comprueban lo que escribes, pero no lo envían ni lo guardan. La web no usa cookies."],
];

export default function Notice() {
  return (
    <>
      <Seo title="Aviso sobre esta web" description="Web de ejemplo para agencias de viajes hecha por 404studios." />
      <div className="wrap pb-24 pt-36 md:pb-32 md:pt-44">
        <PageTitle title="Aviso sobre esta web">Es una web de ejemplo: no vende viajes.</PageTitle>
        <dl className="mt-12 max-w-[70ch] border-t border-line">
          {points.map(([title, text]) => (
            <div key={title} className="border-b border-line py-6">
              <dt className="font-heading text-xl font-bold">{title}</dt>
              <dd className="mt-2 text-lg leading-relaxed text-ink-soft">{text}</dd>
            </div>
          ))}
        </dl>
        <a href={DEMO_CASE_URL} className="btn btn-brand mt-10">Ver qué incluye esta demo</a>
      </div>
    </>
  );
}
