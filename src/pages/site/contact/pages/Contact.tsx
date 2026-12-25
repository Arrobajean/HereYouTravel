import { FaWhatsapp } from "react-icons/fa6";
import { Link } from "react-router-dom";
import LeadForm from "@/components/LeadForm";
import PageTitle from "@/components/PageTitle";
import Seo from "@/components/Seo";
import { company } from "@/data/company";

export default function Contact() {
  return (
    <>
      <Seo title="Contacto" description="Cuéntanos a dónde quieres ir y te preparamos el itinerario. Agencia de viajes en Coral Gables, Miami." />
      <div className="wrap pb-20 pt-32 md:pb-32 md:pt-40">
        <PageTitle title="Cuéntanos tu viaje">
          Con el destino, el mes y cuántos sois nos basta para empezar. Te contestamos en un día laborable.
        </PageTitle>
        <div className="mt-12 grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <div className="panel"><LeadForm submitLabel="Enviar consulta" /></div>
            <p className="mt-5 text-ink-soft">
              ¿Ya sabes el destino? <Link to="/destinos#cotizador" className="link">Calcula el precio en un momento</Link>
            </p>
          </div>
          <address className="not-italic">
            <a href={company.whatsappHref} className="btn btn-line w-full sm:w-auto"><FaWhatsapp aria-hidden className="size-5" /> Escribir por WhatsApp</a>
            <dl className="mt-8 border-t border-line">
              <Row label="Teléfono"><a href={company.phoneHref} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{company.phone}</a></Row>
              <Row label="Correo"><a href={company.emailHref} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{company.email}</a></Row>
              <Row label="Dirección">{company.address}</Row>
              <Row label="Horario">{company.hours.map((line) => <span key={line} className="block">{line}</span>)}</Row>
            </dl>
          </address>
        </div>
      </div>
    </>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line py-4">
      <dt className="text-ink-soft">{label}</dt>
      <dd className="text-lg font-semibold">{children}</dd>
    </div>
  );
}
