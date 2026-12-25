import { type FormEvent, useState } from "react";
import { IS_DEMO, openDemoNotice } from "@/lib/demo";
import { type Lead, type LeadErrors, sendLead, validateLead } from "@/lib/leads";

const EMPTY: Lead = { nombre: "", contacto: "", mensaje: "" };

/** Formulario de contacto. Con `fixedMessage` (el presupuesto) el viajero no escribe mensaje. */
export function useLeadForm(fixedMessage?: string) {
  const [fields, setFields] = useState(EMPTY);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const setField = (name: keyof Lead, value: string) => {
    setFields((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const lead = { ...fields, mensaje: fixedMessage ?? fields.mensaje };
    const found = validateLead(lead);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      form.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
      return;
    }
    if (IS_DEMO) return openDemoNotice();

    setStatus("sending");
    try {
      await sendLead(lead);
      setFields(EMPTY);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return { fields, errors, status, setField, submit };
}
