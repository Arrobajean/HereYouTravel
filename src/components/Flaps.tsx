import { type CSSProperties, Fragment } from "react";
import { useFlaps } from "@/hooks/useFlaps";
import { useSeen } from "@/hooks/useSeen";

interface FlapsProps {
  text: string;
  /** Láminas del panel: fijas, para que nada se mueva al cambiar el texto. */
  length: number;
  align?: "left" | "right";
  /** Empieza en blanco y gira hasta el texto cuando se ve en pantalla. */
  intro?: boolean;
  className?: string;
}

/** Panel de láminas. Es solo dibujo: quien lo usa pone al lado el texto para lectores de pantalla. */
export default function Flaps({ text, length, align = "left", intro = false, className = "" }: FlapsProps) {
  const { ref, seen } = useSeen<HTMLSpanElement>();
  const cells = useFlaps(intro && !seen ? "" : text, length, align);
  return (
    <span ref={ref} aria-hidden className={`flaps ${className}`} style={{ "--n": length } as CSSProperties}>
      <span className="flaps-row">
        {cells.map(({ char, prev, turn }, index) => (
          <span key={index} className="flap">
            <i className="flap-top" data-c={char} />
            <i className="flap-low" data-c={prev} />
            {turn > 0 && (
              <Fragment key={turn}>
                <i className="flap-top flap-out" data-c={prev} />
                <i className="flap-low flap-in" data-c={char} />
              </Fragment>
            )}
          </span>
        ))}
      </span>
    </span>
  );
}
