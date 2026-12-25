import type { Trip } from "../data/trips";

/** Cadena vacía o 0 = sin filtro. */
export interface TripFilters {
  destino: string;
  tipo: string;
  precio: number;
  dias: number;
}

export const readFilters = (params: URLSearchParams): TripFilters => ({
  destino: params.get("destino") ?? "",
  tipo: params.get("tipo") ?? "",
  precio: Number(params.get("precio")) || 0,
  dias: Number(params.get("dias")) || 0,
});

export const filterTrips = (trips: Trip[], { destino, tipo, precio, dias }: TripFilters) =>
  trips.filter(
    (trip) =>
      (!destino || trip.slug === destino) &&
      (!tipo || trip.styles.includes(tipo)) &&
      (!precio || trip.price <= precio) &&
      (!dias || trip.days <= dias),
  );

export const months = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

export const MAX_TRAVELLERS = 20;
/** Tarifas de muestra: al adaptar la web, se cambian por las de la agencia. */
const SUPERIOR_HOTEL_PER_NIGHT = 60;
const HIGH_SEASON = { months: ["julio", "agosto", "diciembre"], rate: 0.12 };

interface QuoteOptions {
  travellers: number;
  superiorHotel: boolean;
  month: string;
}

/** Precio orientativo en dólares, por persona y total. */
export function quoteTrip(trip: Pick<Trip, "price" | "days">, { travellers, superiorHotel, month }: QuoteOptions) {
  const hotel = superiorHotel ? SUPERIOR_HOTEL_PER_NIGHT * (trip.days - 1) : 0;
  const season = HIGH_SEASON.months.includes(month) ? Math.round(trip.price * HIGH_SEASON.rate) : 0;
  const perPerson = trip.price + hotel + season;
  return { hotel, season, perPerson, total: perPerson * travellers };
}

/** Agencia de Miami: dólares con el formato de allí ($4,899). */
export const money = (amount: number) => `$${amount.toLocaleString("en-US")}`;
