import { experiences } from "@/data/experiences";
import { trips } from "@/data/trips";
import { money } from "@/lib/trips";

type Options = [value: string, label: string][];

/** Cada opción es un trozo de la frase «Quiero ir… durante…». */
export const destinationOptions: Options = [["", "a cualquier sitio"], ...trips.map(({ slug, country }): [string, string] => [slug, `a ${country}`])];
export const styleOptions: Options = [
  ["", "en cualquier plan"],
  ...experiences.filter(({ slug }) => trips.some((trip) => trip.styles.includes(slug))).map(({ slug, label }): [string, string] => [slug, label]),
];
export const priceOptions: Options = [["", "sin tope de presupuesto"], ...[2500, 3000, 4000].map((price): [string, string] => [`${price}`, `sin pasar de ${money(price)}`])];
export const daysOptions: Options = [["", "los días que sean"], ["7", "una semana"], ["10", "10 días como mucho"], ["12", "12 días como mucho"]];
