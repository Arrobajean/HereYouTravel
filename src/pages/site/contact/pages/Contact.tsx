import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Button from "@/components/Button";
import LeadForm from "@/components/LeadForm";
import PageTitle from "@/components/PageTitle";
import Seo from "@/components/Seo";
import { company } from "@/data/company";

export default function Contact() {
  return (
    <>
      <Seo title="Contacto" description="Cuéntanos a dónde quieres ir y te preparamos el itinerario. Agencia de viajes en Coral Gables, Miami." />
      <div className="wrap pt-28 md:pt-40">
        <PageTitle title="Cuéntanos tu viaje">
          Con el destino, el mes y cuántos sois nos basta para empezar. Te contestamos en un día laborable.
        </PageTitle>
        <div className="mt-12 grid gap-14 md:mt-20 lg:grid-cols-[1.5fr_1fr] lg:gap-[6vw]">
          <div>
            <div className="tray"><div className="card p-6 sm:p-10"><LeadForm submitLabel="Enviar consulta" /></div></div>
            <p className="mt-5 text-lg">
              ¿Ya sabes el destino? <Link to="/destinos#cotizador" className="link">Calcula el precio en un momento</Link>
            </p>
          </div>
          <address className="not-italic">
            <dl className="space-y-6">
              <Row label="Teléfono"><a href={company.phoneHref} className="inline-flex min-h-11 items-center decoration-2 underline-offset-[6px] hover:underline">{company.phone}</a></Row>
              <Row label="Correo"><a href={company.emailHref} className="inline-flex min-h-11 items-center decoration-2 underline-offset-[6px] [overflow-wrap:anywhere] hover:underline">{company.email}</a></Row>
              <Row label="Dirección">{company.address}</Row>
              <Row label="Horario">{company.hours.map((line) => <span key={line} className="block">{line}</span>)}</Row>
            </dl>
            <Button href={company.whatsappHref} tone="white" className="mt-9">Escribir por WhatsApp</Button>
          </address>
        </div>
      </div>
    </>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-ink-soft">{label}</dt>
      <dd className="text-xl font-bold leading-snug tracking-[-0.02em]">{children}</dd>
    </div>
  );
}
