import Photo from "@/components/Photo";
import type { PhotoName } from "@/data/photos";

/** Cabecera de ficha: la foto a sangre con el título encima. */
export default function PhotoHeader({ photo, title, children }: { photo: PhotoName; title: string; children: string }) {
  return (
    <div className="relative flex min-h-[28rem] items-end overflow-hidden bg-ink pt-20 md:min-h-[38rem]">
      <Photo name={photo} sizes="100vw" loading="eager" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
      <div className="wrap relative pb-10 text-white md:pb-14">
        <h1 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] md:text-7xl">{title}</h1>
        <p className="mt-4 max-w-[45ch] text-lg leading-snug md:text-2xl">{children}</p>
      </div>
    </div>
  );
}
