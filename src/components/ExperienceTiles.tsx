import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import PlaneWindow from "@/components/PlaneWindow";
import type { Experience } from "@/data/experiences";

/** Altura de cada persiana, para que no parezcan cuatro fotos en fila. */
const SHADES = [0.86, 0.62, 0.95, 0.74];

/** Una fila de asientos: cuatro ventanillas, cada una con la persiana a su altura hasta que te acercas. */
export default function ExperienceTiles({ experiences }: { experiences: Experience[] }) {
  return (
    <ul className="grid gap-9 md:grid-cols-4 md:gap-[3vw]">
      {experiences.map(({ slug, title, tagline, photo }, index) => (
        <li
          key={slug}
          data-in=""
          style={{ "--wait": `${index * 90}ms` } as CSSProperties}
          className="seat group relative grid grid-cols-[clamp(104px,33vw,150px)_1fr] items-center gap-x-5 md:block"
        >
          <PlaneWindow photo={photo} alt="" width="150px" wide="21vw" open={SHADES[index % SHADES.length]} />
          <div className="md:mt-7">
            <h3 className="text-2xl font-bold leading-[1.08] tracking-[-0.03em]">
              <Link to={`/experiencias/${slug}`} className="decoration-2 underline-offset-[6px] after:absolute after:inset-0 group-hover:underline">{title}</Link>
            </h3>
            <p className="mt-2 leading-snug text-ink-soft lg:text-lg lg:leading-snug">{tagline}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
