import { Minus, Plus } from "lucide-react";
import LeadForm from "@/components/LeadForm";
import SelectField from "@/components/SelectField";
import { trips, type Trip } from "@/data/trips";
import { useQuote } from "@/hooks/useQuote";
import { MAX_TRAVELLERS, money, months } from "@/lib/trips";

const tripOptions = trips.map(({ slug, country, days }): [string, string] => [slug, `${country}, ${days} días`]);
const monthOptions = months.map((month): [string, string] => [month, month[0].toUpperCase() + month.slice(1)]);

/** Cotizador: el precio cambia al momento y el itinerario se pide en el mismo sitio. */
export default function QuoteSection({ trip: fixedTrip }: { trip?: Trip }) {
  const { trip, setTrip, travellers, addTravellers, superiorHotel, setSuperiorHotel, month, setMonth, quote, summary } =
    useQuote(fixedTrip);

  return (
    <section id="cotizador" aria-labelledby="cotizador-titulo" className="overflow-hidden rounded-2xl bg-white">
      <div className="grid lg:grid-cols-[1.2fr_1fr]">
        <div className="p-6 sm:p-10">
          <h2 id="cotizador-titulo" className="title">Cotiza tu viaje{fixedTrip && ` a ${trip.country}`}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {!fixedTrip && <SelectField id="viaje" label="Viaje" value={trip.slug} options={tripOptions} onChange={setTrip} />}
            <SelectField id="mes" label="Mes de salida" value={month} options={monthOptions} onChange={setMonth} />
            <div role="group" aria-labelledby="viajeros-etiqueta">
              <p id="viajeros-etiqueta" className="font-semibold">Viajeros</p>
              <div className="mt-2 flex items-center gap-4">
                <Stepper label="Quitar un viajero" disabled={travellers === 1} onClick={() => addTravellers(-1)}><Minus aria-hidden /></Stepper>
                <output className="w-8 text-center font-heading text-2xl font-bold tabular-nums">{travellers}</output>
                <Stepper label="Añadir un viajero" disabled={travellers === MAX_TRAVELLERS} onClick={() => addTravellers(1)}><Plus aria-hidden /></Stepper>
              </div>
            </div>
            <fieldset className={fixedTrip ? "sm:col-span-2" : ""}>
              <legend className="font-semibold">Hotel</legend>
              <div className="mt-2 flex flex-col">
                {[false, true].map((superior) => (
                  <label key={`${superior}`} className="flex min-h-11 cursor-pointer items-center gap-3">
                    <input
                      type="radio"
                      name="hotel"
                      checked={superiorHotel === superior}
                      onChange={() => setSuperiorHotel(superior)}
                      className="size-5 accent-brand"
                    />
                    {superior ? "Uno superior" : "El del itinerario"}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </div>

        <div className="flex flex-col justify-center bg-brand p-6 text-white sm:p-10">
          <p className="text-lg">
            {trip.country}, {travellers === 1 ? "1 viajero" : `${travellers} viajeros`}
          </p>
          <output aria-live="polite" className="mt-1 block font-heading text-5xl font-extrabold tabular-nums tracking-[-0.03em] md:text-6xl">
            {money(quote.total)}
          </output>
          <dl className="mt-7 border-t border-white/40">
            <PriceLine label="Viaje por persona" amount={trip.price} />
            {quote.hotel > 0 && <PriceLine label="Hotel superior" amount={quote.hotel} />}
            {quote.season > 0 && <PriceLine label="Temporada alta" amount={quote.season} />}
            {quote.perPerson > trip.price && <PriceLine label="Total por persona" amount={quote.perPerson} />}
          </dl>
          <p className="mt-5">Precio orientativo con vuelos desde Miami. Se cierra al confirmar fechas.</p>
        </div>
      </div>

      <div className="border-t border-line p-6 sm:p-10">
        <h3 className="text-xl font-bold">¿Te encaja? Pide el itinerario</h3>
        <p className="mb-6 mt-1 text-ink-soft">Te llega con este precio y sin compromiso.</p>
        <LeadForm message={summary} submitLabel="Pedir itinerario" />
      </div>
    </section>
  );
}

function Stepper({ label, ...props }: { label: string; disabled: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid size-12 place-items-center rounded-full border border-[#8A7F75] transition-colors hover:border-ink disabled:opacity-40"
      {...props}
    />
  );
}

function PriceLine({ label, amount }: { label: string; amount: number }) {
  return (
    <div className="flex justify-between border-b border-white/40 py-3 last:font-bold">
      <dt>{label}</dt>
      <dd className="tabular-nums">{money(amount)}</dd>
    </div>
  );
}
