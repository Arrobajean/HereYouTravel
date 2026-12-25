import { Link } from "react-router-dom";
import Photo from "@/components/Photo";
import type { Experience } from "@/data/experiences";

/** Fotos grandes en dos filas alternas (ancha y estrecha). */
export default function ExperienceTiles({ experiences }: { experiences: Experience[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-12 md:gap-6">
      {experiences.map(({ slug, title, tagline, photo }, index) => (
        <li
          key={slug}
          className={`group relative flex min-h-64 items-end overflow-hidden rounded-2xl md:min-h-[26rem] ${index % 4 === 0 || index % 4 === 3 ? "md:col-span-7" : "md:col-span-5"}`}
        >
          <Photo
            name={photo}
            alt=""
            sizes="(min-width: 768px) 60vw, 100vw"
            className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="relative w-full bg-gradient-to-t from-black/85 via-black/65 to-transparent p-6 pt-20 text-white sm:p-8 sm:pt-24">
            <h3 className="text-2xl font-bold md:text-3xl">
              <Link to={`/experiencias/${slug}`} className="after:absolute after:inset-0">{title}</Link>
            </h3>
            <p className="mt-1.5 max-w-[42ch] text-lg leading-snug">{tagline}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
