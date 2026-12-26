import Button from "@/components/Button";
import PageTitle from "@/components/PageTitle";
import Seo from "@/components/Seo";
import { DEMO_CASE_URL } from "@/lib/demo";

const points = [
  ["Quién la ha hecho", "404studios, como ejemplo de lo que puede tener una agencia de viajes."],
  ["Qué es de muestra", "Los viajes, los precios, las fechas y los datos de contacto. No se puede comprar nada."],
  ["Qué pasa con tus datos", "Nada: los formularios comprueban lo que escribes, pero no lo envían ni lo guardan. La web no usa cookies."],
];

export default function Notice() {
  return (
    <>
      <Seo title="Aviso sobre esta web" description="Web de ejemplo para agencias de viajes hecha por 404studios." />
      <div className="wrap pt-28 md:pt-40">
        <PageTitle title="Aviso sobre esta web">Es una web de ejemplo: no vende viajes.</PageTitle>
        <dl className="mt-14 max-w-[60ch] space-y-10 md:mt-20">
          {points.map(([title, text]) => (
            <div key={title}>
              <dt className="text-2xl font-bold tracking-[-0.03em] md:text-3xl">{title}</dt>
              <dd className="mt-2 text-lg leading-relaxed text-ink-soft">{text}</dd>
            </div>
          ))}
        </dl>
        <Button href={DEMO_CASE_URL} className="mt-12">Ver qué incluye esta demo</Button>
      </div>
    </>
  );
}
