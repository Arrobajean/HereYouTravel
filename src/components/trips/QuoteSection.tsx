import Flaps from "@/components/Flaps";
import Icon from "@/components/Icon";
import LeadForm from "@/components/LeadForm";
import SelectField from "@/components/SelectField";
import { trips, type Trip } from "@/data/trips";
import { useQuote } from "@/hooks/useQuote";
import { MAX_TRAVELLERS, money, months } from "@/lib/trips";

const tripOptions = trips.map(({ slug, country, days }): [string, string] => [slug, `${country}, ${days} días`]);
const monthOptions = months.map((month): [string, string] => [month, month[0].toUpperCase() + month.slice(1)]);

/** Cotizador con forma de tarjeta de embarque: el total sale en el talón y el itinerario se pide en el mismo cartón. */
export default function QuoteSection({ trip: fixedTrip }: { trip?: Trip }) {
  const { trip, setTrip, travellers, addTravellers, superiorHotel, setSuperiorHotel, month, setMonth, quote, summary } =
    useQuote(fixedTrip);

  return (
    <section id="cotizador" aria-labelledby="cotizador-titulo">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 md:mb-12">
        <h2 id="cotizador-titulo" className="title">Cotiza tu viaje{fixedTrip && ` a ${trip.country}`}</h2>
        <p className="max-w-[34ch] text-lg leading-snug text-ink-soft">Cambia el mes, los viajeros o el hotel: el total gira en el talón.</p>
      </div>

      <div data-in="" className="tray pass">
        <div className="card">
          <div className="grid lg:grid-cols-[1fr_25rem]">
            <div className="p-5 sm:p-9 lg:p-11">
              <div className="flex items-end gap-4 sm:gap-7">
                <Airport code="MIA" city="Miami" />
                <span aria-hidden className="flex grow items-center gap-2 pb-9 text-brand sm:gap-4">
                  <span className="cut grow" />
                  <Icon name="arrow" className="size-7 sm:size-9" />
                </span>
                <Airport code={trip.code} city={trip.city} />
              </div>

              <div className="mt-9 grid gap-x-6 gap-y-7 sm:grid-cols-2">
                {!fixedTrip && <SelectField id="viaje" label="Viaje" value={trip.slug} options={tripOptions} onChange={setTrip} />}
                <SelectField id="mes" label="Mes de salida" value={month} options={monthOptions} onChange={setMonth} />
                <div role="group" aria-labelledby="viajeros-etiqueta">
                  <p id="viajeros-etiqueta" className="font-bold">Viajeros</p>
                  <div className="mt-2 flex items-center gap-3">
                    <Stepper label="Quitar un viajero" disabled={travellers === 1} onClick={() => addTravellers(-1)}><Icon name="minus" /></Stepper>
                    <output className="w-12 text-center text-3xl font-bold tabular-nums">{travellers}</output>
                    <Stepper label="Añadir un viajero" disabled={travellers === MAX_TRAVELLERS} onClick={() => addTravellers(1)}><Icon name="plus" /></Stepper>
                  </div>
                </div>
                <fieldset className={fixedTrip ? "sm:col-span-2 lg:max-w-md" : ""}>
                  <legend className="font-bold">Hotel</legend>
                  <div className="seg mt-2">
                    {[false, true].map((superior) => (
                      <label key={`${superior}`}>
                        <input type="radio" name="hotel" checked={superiorHotel === superior} onChange={() => setSuperiorHotel(superior)} className="sr-only" />
                        <span>{superior ? "Uno superior" : "El del plan"}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            </div>

            <div className="notch notch-side relative flex flex-col justify-center bg-brand p-5 py-8 text-white sm:p-9 lg:rounded-tr-3xl lg:p-10">
              <p className="text-lg">
                {trip.country}, {travellers === 1 ? "1 viajero" : `${travellers} viajeros`}
              </p>
              <div className="mt-4 rounded-2xl bg-ink p-2">
                <Flaps text={money(quote.total)} length={8} align="right" />
              </div>
              <output aria-live="polite" className="sr-only">Total: {money(quote.total)}</output>
              <dl className="mt-7">
                <PriceLine label="Viaje por persona" amount={trip.price} />
                {quote.hotel > 0 && <PriceLine label="Hotel superior" amount={quote.hotel} />}
                {quote.season > 0 && <PriceLine label="Temporada alta" amount={quote.season} />}
                {quote.perPerson > trip.price && <PriceLine label="Total por persona" amount={quote.perPerson} />}
              </dl>
              <p className="mt-5 leading-snug">Precio orientativo con vuelos desde Miami. Se cierra al confirmar fechas.</p>
            </div>
          </div>

          <div className="notch relative">
            <div className="cut mx-5" />
            <div className="grid gap-x-14 gap-y-7 p-5 pt-9 sm:p-9 lg:grid-cols-[1fr_1.7fr] lg:p-11">
              <div>
                <h3 className="text-3xl font-bold leading-[1.08] tracking-[-0.03em]">¿Te encaja? Pide el itinerario</h3>
                <p className="mt-3 max-w-[32ch] text-lg leading-snug text-ink-soft">Te llega con este precio y sin compromiso.</p>
              </div>
              <LeadForm message={summary} submitLabel="Pedir itinerario" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Airport({ code, city }: { code: string; city: string }) {
  return (
    <div className="w-[clamp(4.5rem,25.6vw,6.25rem)] shrink-0 sm:w-44">
      <div className="rounded-xl bg-ink p-1.5"><Flaps text={code} length={3} /></div>
      <p className="mt-2 leading-snug"><span className="sr-only">{code}, </span>{city}</p>
    </div>
  );
}

function Stepper({ label, ...props }: { label: string; disabled: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" aria-label={label} className="round !bg-cabin" {...props} />;
}

function PriceLine({ label, amount }: { label: string; amount: number }) {
  return (
    <div className="flex justify-between gap-4 py-2 last:font-bold">
      <dt>{label}</dt>
      <dd className="tabular-nums">{money(amount)}</dd>
    </div>
  );
}
