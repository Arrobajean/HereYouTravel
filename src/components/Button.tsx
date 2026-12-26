import type { ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import Icon from "@/components/Icon";

/** Nombres enteros: Tailwind solo conserva las clases que lee escritas. */
const TONES = { brand: "btn btn-brand", white: "btn btn-white", ink: "btn btn-ink" };

interface ButtonProps {
  to?: LinkProps["to"];
  href?: string;
  tone?: keyof typeof TONES;
  icon?: "arrow" | "down";
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
  children: ReactNode;
}

/** Botón con el icono en su propio círculo. Con `to` o `href` es un enlace; sin ellos, envía el formulario. */
export default function Button({ to, href, tone = "brand", icon = "arrow", disabled, className = "", children, ...label }: ButtonProps) {
  const classes = `${TONES[tone]} ${className}`;
  const inside = (
    <>
      <span>{children}</span>
      <span className="btn-dot"><Icon name={icon} /></span>
    </>
  );
  if (to) return <Link to={to} className={classes} {...label}>{inside}</Link>;
  if (href) return <a href={href} className={classes} {...label}>{inside}</a>;
  return <button type="submit" disabled={disabled} className={classes} {...label}>{inside}</button>;
}
