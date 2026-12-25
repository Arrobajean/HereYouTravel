import assert from "node:assert/strict";
import { test } from "node:test";
import { trips } from "../data/trips.ts";
import { validateLead } from "./leads.ts";
import { filterTrips, money, quoteTrip, readFilters } from "./trips.ts";

const slugs = (query: string) => filterTrips(trips, readFilters(new URLSearchParams(query))).map((trip) => trip.slug);

test("el itinerario de cada viaje tiene un plan por día", () => {
  for (const trip of trips) assert.equal(trip.itinerary.length, trip.days, trip.slug);
});

test("los filtros se combinan y lo que no se entiende se ignora", () => {
  assert.equal(slugs("").length, 6);
  assert.deepEqual(slugs("tipo=viajes-en-grupo&precio=3000"), ["peru", "tailandia"]);
  assert.deepEqual(slugs("dias=7"), ["republica-dominicana"]);
  assert.deepEqual(slugs("destino=japon&precio=2500"), []);
  assert.equal(slugs("precio=barato").length, 6);
});

test("el precio suma hotel superior y temporada alta por persona", () => {
  const trip = { price: 1000, days: 8 };
  assert.equal(quoteTrip(trip, { travellers: 2, superiorHotel: false, month: "mayo" }).total, 2000);
  const high = quoteTrip(trip, { travellers: 3, superiorHotel: true, month: "agosto" });
  assert.deepEqual(high, { hotel: 420, season: 120, perPerson: 1540, total: 4620 });
  assert.equal(money(high.total), "$4,620");
});

test("el formulario pide nombre, una forma de contestar y un mensaje", () => {
  const ok = { nombre: "Ana", contacto: "+1 (305) 555-0142", mensaje: "Japón para dos" };
  assert.deepEqual(validateLead(ok), {});
  assert.deepEqual(validateLead({ ...ok, contacto: "ana@ejemplo.es" }), {});
  assert.ok(validateLead({ ...ok, contacto: "ana@" }).contacto);
  assert.ok(validateLead({ ...ok, contacto: "305" }).contacto);
  assert.deepEqual(Object.keys(validateLead({ nombre: " ", contacto: "", mensaje: "hola" })), ["nombre", "contacto", "mensaje"]);
});
