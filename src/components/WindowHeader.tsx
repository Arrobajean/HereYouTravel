import type { ReactNode } from "react";
import PlaneWindow from "@/components/PlaneWindow";
import type { PhotoName } from "@/data/photos";

interface WindowHeaderProps {
  photo: PhotoName;
  title: string;
  tagline: string;
  /** Debajo del título: precio, botones. */
  children: ReactNode;
}

/** Cabecera de ficha: asiento de ventanilla. La persiana sube al entrar. */
export default function WindowHeader({ photo, title, tagline, children }: WindowHeaderProps) {
  return (
    <div className="wrap grid gap-x-[6vw] gap-y-8 pt-24 md:grid-cols-[1.35fr_1fr] md:items-center lg:min-h-[100svh] lg:pb-14 lg:pt-28">
      <div className="max-md:contents">
        <div className="max-md:order-1">
          <h1 className="text-balance text-[clamp(2.75rem,8.2vw,7.5rem)] font-bold leading-[0.94] tracking-[-0.05em]">{title}</h1>
          <p className="mt-4 max-w-[30ch] text-xl leading-snug text-ink-soft md:text-2xl md:leading-snug">{tagline}</p>
        </div>
        <div className="max-md:order-3 md:mt-10">{children}</div>
      </div>
      <PlaneWindow key={photo} photo={photo} width="min(64vw, 38svh)" wide="min(38vw, 58svh)" eager opening className="mx-auto w-[min(64vw,38svh)] max-md:order-2 md:w-[min(100%,58svh)] md:justify-self-end" />
    </div>
  );
}
