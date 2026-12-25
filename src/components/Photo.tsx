import type { ImgHTMLAttributes } from "react";
import { type PhotoName, photos } from "@/data/photos";

interface PhotoProps extends ImgHTMLAttributes<HTMLImageElement> {
  name: PhotoName;
  /** Ancho que ocupa en pantalla, para que el navegador elija tamaño. */
  sizes: string;
}

export default function Photo({ name, alt, ...props }: PhotoProps) {
  const photo = photos[name];
  return (
    <img
      src={`/fotos/${name}.webp`}
      srcSet={`/fotos/${name}-800.webp 800w, /fotos/${name}.webp ${photo.width}w`}
      width={photo.width}
      height={photo.height}
      alt={alt ?? photo.alt}
      loading="lazy"
      {...props}
    />
  );
}
