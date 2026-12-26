import type { ImgHTMLAttributes } from "react";
import { type PhotoName, photos } from "@/data/photos";

interface PhotoProps extends ImgHTMLAttributes<HTMLImageElement> {
  name: PhotoName;
  /** Ancho que ocupa en pantalla, para que el navegador elija tamaño. */
  sizes: string;
  /** Para la foto que se ve nada más abrir: se pide la primera. */
  eager?: boolean;
}

export default function Photo({ name, alt, eager = false, ...props }: PhotoProps) {
  const photo = photos[name];
  return (
    <img
      src={`/fotos/${name}.webp`}
      srcSet={`/fotos/${name}-800.webp 800w, /fotos/${name}.webp ${photo.width}w`}
      width={photo.width}
      height={photo.height}
      alt={alt ?? photo.alt}
      loading={eager ? "eager" : "lazy"}
      style={{ objectPosition: photo.focus }}
      // En minúsculas porque React 18 aún no conoce `fetchPriority`.
      {...(eager && { fetchpriority: "high" })}
      {...props}
    />
  );
}
