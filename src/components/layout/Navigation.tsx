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
  const { open, setOpen } = useMenu();

  return (
    <header>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-bold focus:text-ink"
      >
        Saltar al contenido
      </a>

      <div className="bar">
        <Link to="/" aria-label="HereYouTravel, inicio" onClick={() => setOpen(false)} className="grid min-h-11 place-items-center">
          <img src="/logo/hereyoutravel.webp" alt="" width={600} height={302} className="h-9 w-auto lg:h-10" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {links.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `inline-flex min-h-11 items-center font-bold decoration-2 underline-offset-[7px] hover:underline ${isActive ? "underline" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
          <a href={company.phoneHref} className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-bold text-ink">{company.phone}</a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="burger lg:hidden"
        >
          <span />
          <span />
        </button>
      </div>

      <nav id="menu-movil" aria-label="Menú" data-open={open} className="menu lg:hidden">
        <ul>
          {links.map(({ label, to }, index) => (
            <li key={to} style={{ transitionDelay: open ? `${120 + index * 55}ms` : "0ms" }}>
              <Link to={to} onClick={() => setOpen(false)}>{label}</Link>
            </li>
          ))}
        </ul>
        <a href={company.phoneHref} className="inline-flex min-h-12 items-center text-lg font-bold underline underline-offset-[6px]">{company.phone}</a>
      </nav>
    </header>
  );
}
