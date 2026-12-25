import { Menu, Phone, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { company } from "@/data/company";
import { useMenu } from "@/hooks/useMenu";

const links = [
  { label: "Destinos", to: "/destinos" },
  { label: "Experiencias", to: "/experiencias" },
  { label: "Blog", to: "/blog" },
  { label: "Nosotros", to: "/nosotros" },
  { label: "Contacto", to: "/contacto" },
];

export default function Navigation() {
  const { open, setOpen, solid } = useMenu();

  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${solid ? "bg-brand" : ""}`}>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Saltar al contenido
      </a>
      <div className="wrap flex h-20 items-center justify-between">
        <Link to="/" aria-label="HereYouTravel, inicio">
          <img src="/logo/hereyoutravel.webp" alt="" width={600} height={302} className="h-12 w-auto" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {links.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `inline-flex min-h-11 items-center font-heading font-semibold decoration-2 underline-offset-8 hover:underline ${isActive ? "underline" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
          <a href={company.phoneHref} className="btn btn-white">
            <Phone aria-hidden className="size-4" /> {company.phone}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="-mr-3 grid size-12 place-items-center lg:hidden"
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>

      <nav
        id="menu-movil"
        aria-label="Principal"
        hidden={!open}
        className="h-[calc(100dvh-5rem)] overflow-y-auto bg-brand lg:hidden"
      >
        <ul className="wrap pt-4">
          {links.map(({ label, to }) => (
            <li key={to} className="border-b border-white/30">
              <Link to={to} className="block py-5 font-heading text-2xl font-bold">{label}</Link>
            </li>
          ))}
        </ul>
        <div className="wrap pb-24 pt-8">
          <a href={company.phoneHref} className="btn btn-white w-full">
            <Phone aria-hidden className="size-4" /> {company.phone}
          </a>
        </div>
      </nav>
    </header>
  );
}
