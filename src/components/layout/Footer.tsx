import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { company } from "@/data/company";
import { experiences } from "@/data/experiences";
import { trips } from "@/data/trips";
import { IS_DEMO } from "@/lib/demo";

const columns = [
  { title: "Destinos", links: trips.map(({ slug, country }) => ({ to: `/destinos/${slug}`, label: country })) },
  { title: "Experiencias", links: experiences.map(({ slug, title }) => ({ to: `/experiencias/${slug}`, label: title })) },
];

const networks = [
  { label: "Instagram", href: "https://www.instagram.com", Icon: FaInstagram },
  { label: "Facebook", href: "https://www.facebook.com", Icon: FaFacebookF },
  { label: "YouTube", href: "https://www.youtube.com", Icon: FaYoutube },
  { label: "TikTok", href: "https://www.tiktok.com", Icon: FaTiktok },
];

export default function Footer() {
  return (
    <footer className="bg-brand text-white">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="col-span-2 lg:col-span-1">
          <img src="/logo/hereyoutravel.webp" alt="HereYouTravel" width={600} height={302} loading="lazy" className="h-20 w-auto" />
          <p className="mt-5 max-w-[30ch] leading-relaxed">Viajes con vuelo, hotel y seguro desde Miami.</p>
          <ul className="-ml-3 mt-3 flex">
            {networks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} aria-label={label} className="grid size-11 place-items-center rounded-full transition-colors hover:bg-brand-deep">
                  <Icon aria-hidden className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        {columns.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <p className="font-heading text-lg font-bold">{title}</p>
            <ul className="mt-2">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="inline-flex min-h-11 items-center leading-tight underline-offset-4 hover:underline">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <address className="col-span-2 not-italic lg:col-span-1">
          <p className="font-heading text-lg font-bold">Contacto</p>
          <p className="mt-2"><a href={company.phoneHref} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{company.phone}</a></p>
          <p><a href={company.emailHref} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{company.email}</a></p>
          <p className="py-2">{company.address}</p>
          {company.hours.map((line) => <p key={line}>{line}</p>)}
        </address>
      </div>
      <div className="border-t border-white/40">
        <div className="wrap flex flex-col gap-x-8 pb-24 pt-5 text-sm sm:flex-row sm:justify-between">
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
