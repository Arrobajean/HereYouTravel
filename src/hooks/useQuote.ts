import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { findTrip, trips, type Trip } from "@/data/trips";
import { MAX_TRAVELLERS, money, quoteTrip } from "@/lib/trips";

/** Presupuesto en vivo. Sin `fixedTrip`, el viaje elegido va en la dirección (`?viaje=`). */
export function useQuote(fixedTrip?: Trip) {
  const [params, setParams] = useSearchParams();
  const [travellers, setTravellers] = useState(2);
  const [superiorHotel, setSuperiorHotel] = useState(false);
  const [month, setMonth] = useState("septiembre");

  const trip = fixedTrip ?? findTrip(params.get("viaje")) ?? trips[0];
  const quote = quoteTrip(trip, { travellers, superiorHotel, month });

  const setTrip = (slug: string) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        next.set("viaje", slug);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );

  return {
    trip,
    setTrip,
    travellers,
    addTravellers: (amount: number) =>
      setTravellers((current) => Math.min(MAX_TRAVELLERS, Math.max(1, current + amount))),
    superiorHotel,
    setSuperiorHotel,
    month,
    setMonth,
    quote,
    summary:
      `${trip.country}, ${trip.days} días en ${month}, ${travellers} ${travellers === 1 ? "viajero" : "viajeros"}, ` +
      `${superiorHotel ? "hotel superior" : "hotel del itinerario"}. Total orientativo: ${money(quote.total)}.`,
  };
}
