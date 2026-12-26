import type { CSSProperties } from "react";
import Photo from "@/components/Photo";
import { type PhotoName, photos } from "@/data/photos";

interface PlaneWindowProps {
  photo: PhotoName;
  /** Ancho de la ventanilla en pantalla: en el móvil y en el ordenador. */
  width: string;
  wide?: string;
  alt?: string;
  eager?: boolean;
  /** Cuánto está subida la persiana, de 0 a 1. */
  open?: number;
  /** La persiana sube sola al aparecer. */
  opening?: boolean;
  className?: string;
}

/** La foto de un destino, vista por la ventanilla del avión. */
export default function PlaneWindow({ photo, width, wide = width, alt, eager = false, open = 1, opening = false, className = "" }: PlaneWindowProps) {
  // La foto se recorta por los lados: hace falta tan grande como para llenar el alto del cristal, 1,2 veces el ancho de la ventanilla.
  const zoom = ((1.2 * photos[photo].width) / photos[photo].height).toFixed(2);
  const sizes = `(min-width: 1024px) calc(${wide} * ${zoom}), calc(${width} * ${zoom})`;

  return (
    <span className={`window ${className}`}>
      <span className="window-rim">
        <span className="window-glass">
          <Photo name={photo} alt={alt} sizes={sizes} eager={eager} className="size-full object-cover" />
          <span className={`window-shade ${opening ? "window-shade-opening" : ""}`} style={{ "--open": open } as CSSProperties} />
        </span>
      </span>
    </span>
  );
}
