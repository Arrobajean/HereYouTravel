import { Link } from "react-router-dom";
import Button from "@/components/Button";
import Flaps from "@/components/Flaps";
import { company } from "@/data/company";
import { experiences } from "@/data/experiences";
import { trips } from "@/data/trips";
import { IS_DEMO } from "@/lib/demo";

const columns = [
  { title: "Destinos", links: trips.map(({ slug, country }) => ({ to: `/destinos/${slug}`, label: country })) },
  { title: "Experiencias", links: experiences.map(({ slug, title }) => ({ to: `/experiencias/${slug}`, label: title })) },
];

const networks = [
  ["Instagram", "https://www.instagram.com"],
  ["Facebook", "https://www.facebook.com"],
  ["YouTube", "https://www.youtube.com"],
  ["TikTok", "https://www.tiktok.com"],
];

const link = "inline-flex min-h-11 items-center leading-tight decoration-2 underline-offset-[6px] hover:underline";

export default function Footer() {
  return (
    <footer className="mt-[var(--air)] rounded-t-[2.5rem] bg-ink text-white md:rounded-t-[4rem]">
      <div className="wrap pb-28 pt-16 md:pt-28">
        <p className="sr-only">Buen viaje</p>
        <Flaps text="Buen viaje" length={10} intro />
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 md:mt-16">
          <p className="max-w-[30ch] text-2xl font-bold leading-[1.15] tracking-[-0.03em] md:text-4xl md:leading-[1.1]">Dinos destino, mes y cuántos sois. Con eso empezamos.</p>
          <Button to="/contacto">Cuéntanos tu viaje</Button>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-24 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div className="col-span-2 lg:col-span-1">
            <img src="/logo/hereyoutravel.webp" alt="HereYouTravel" width={600} height={302} loading="lazy" className="h-20 w-auto" />
            <p className="mt-5 max-w-[26ch] leading-relaxed text-white/75">Viajes con vuelo, hotel y seguro desde Miami.</p>
          </div>
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <p className="text-lg font-bold">{title}</p>
              <ul className="mt-2 text-white/80">
                {links.map(({ to, label }) => (
                  <li key={to}><Link to={to} className={link}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
          <address className="col-span-2 not-italic text-white/80 lg:col-span-1">
            <p className="text-lg font-bold text-white">Contacto</p>
            <p className="mt-2"><a href={company.phoneHref} className={link}>{company.phone}</a></p>
            <p><a href={company.emailHref} className={link}>{company.email}</a></p>
            <p className="py-2">{company.address}</p>
            {company.hours.map((line) => <p key={line}>{line}</p>)}
            <ul className="mt-3 flex flex-wrap gap-x-5">
              {networks.map(([label, href]) => (
                <li key={label}><a href={href} className={link}>{label}</a></li>
              ))}
            </ul>
          </address>
        </div>

        <div className="mt-14 flex flex-col gap-x-8 text-sm text-white/75 sm:flex-row sm:justify-between">
          <p>
            {IS_DEMO && "Web de ejemplo con datos de muestra. "}
            <Link to="/aviso" className="inline-flex min-h-11 items-center underline underline-offset-4">Aviso sobre esta web</Link>
          </p>
          <p>
            Web hecha por{" "}
            <a href="https://www.404studios.es" className="inline-flex min-h-11 items-center underline underline-offset-4">404studios</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
