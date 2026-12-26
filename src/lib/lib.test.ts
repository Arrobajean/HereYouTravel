import assert from "node:assert/strict";
import { test } from "node:test";
import { trips } from "../data/trips.ts";
import { flipPath, toCells } from "./flaps.ts";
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

test("las láminas rellenan el panel y nunca lo desbordan", () => {
  assert.deepEqual(toCells("Perú", 6), ["P", "E", "R", "Ú", " ", " "]);
  assert.deepEqual(toCells("$99", 5, "right"), [" ", " ", "$", "9", "9"]);
  assert.equal(toCells("República Dominicana", 10).length, 10);
  trips.forEach(({ board, code }) => assert.ok(board.length <= 10 && code.length === 3, board));
});

test("cada lámina acaba en su letra, y no gira si ya la tiene", () => {
  assert.deepEqual(flipPath("A", "A", 0), []);
  assert.deepEqual(flipPath("6", "7", 1), ["7"]);
  for (const to of ["Ó", "7", " ", "$"]) for (let index = 0; index < 11; index++) assert.equal(flipPath("X", to, index).at(-1), to);
});
