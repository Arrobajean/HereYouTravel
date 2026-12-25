export interface Lead {
  nombre: string;
  contacto: string;
  mensaje: string;
}

export type LeadErrors = Partial<Record<keyof Lead, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[0-9\s()-]{9,20}$/;

export function validateLead({ nombre, contacto, mensaje }: Lead): LeadErrors {
  const errors: LeadErrors = {};
  const contact = contacto.trim();

  if (!nombre.trim()) errors.nombre = "Escribe tu nombre.";
  if (!contact) errors.contacto = "Déjanos un teléfono o un correo para contestarte.";
  else if (!EMAIL.test(contact) && !PHONE.test(contact))
    errors.contacto = "Revisa el dato: parece que falta algo en el teléfono o en el correo.";
  if (mensaje.trim().length < 10) errors.mensaje = "Cuéntanos un poco más: a dónde, cuándo y cuántos sois.";

  return errors;
}

/** Guarda el contacto en Firestore (`contactos`, ver firestore.rules). Firebase solo se descarga aquí. */
export async function sendLead(lead: Lead) {
  const [{ db }, { addDoc, collection, serverTimestamp }] = await Promise.all([
    import("./firebase"),
    import("firebase/firestore"),
  ]);
  await addDoc(collection(db, "contactos"), { ...lead, creado: serverTimestamp() });
}
