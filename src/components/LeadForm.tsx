import { Link } from "react-router-dom";
import { useLeadForm } from "@/hooks/useLeadForm";
import type { Lead } from "@/lib/leads";

interface LeadFormProps {
  submitLabel: string;
  /** Mensaje ya escrito (el presupuesto). Sin él, el formulario lo pide. */
  message?: string;
}

export default function LeadForm({ submitLabel, message }: LeadFormProps) {
  const { fields, errors, status, setField, submit } = useLeadForm(message);

  const fieldProps = (name: keyof Lead) => ({
    id: name,
    name,
    value: fields[name],
    className: "field",
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `error-${name}` : undefined,
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="nombre" className="font-semibold">Nombre</label>
        <input {...fieldProps("nombre")} maxLength={120} autoComplete="name" onChange={(event) => setField("nombre", event.target.value)} />
        <FieldError name="nombre" message={errors.nombre} />
      </div>
      <div>
        <label htmlFor="contacto" className="font-semibold">Teléfono o correo</label>
        <input {...fieldProps("contacto")} maxLength={200} onChange={(event) => setField("contacto", event.target.value)} />
        <FieldError name="contacto" message={errors.contacto} />
      </div>
      {!message && (
        <div className="sm:col-span-2">
          <label htmlFor="mensaje" className="font-semibold">Tu viaje</label>
          <textarea
            {...fieldProps("mensaje")}
            rows={5}
            maxLength={2000}
            placeholder="Por ejemplo: Japón en octubre, dos personas, unos doce días"
            onChange={(event) => setField("mensaje", event.target.value)}
          />
          <FieldError name="mensaje" message={errors.mensaje} />
        </div>
      )}
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "sending"} className="btn btn-brand shrink-0">
          {status === "sending" ? "Enviando…" : submitLabel}
        </button>
        <p className="text-sm text-ink-soft">
          Usamos tus datos solo para contestarte.{" "}
          <Link to="/aviso" className="inline-flex min-h-11 items-center underline underline-offset-4">Más información</Link>
        </p>
      </div>
      <p role="status" className="font-semibold empty:hidden sm:col-span-2">
        {status === "sent" && "Recibido. Te contestamos en un día laborable."}
        {status === "failed" && "No hemos podido enviarlo. Prueba otra vez o llámanos."}
      </p>
    </form>
  );
}

function FieldError({ name, message }: { name: string; message?: string }) {
  if (!message) return null;
  return <p id={`error-${name}`} className="mt-2 text-sm font-medium text-brand-deep">{message}</p>;
}
