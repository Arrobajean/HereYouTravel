import { trips } from "@/data/trips";
import { money } from "@/lib/trips";

type Options = [value: string, label: string][];

export const destinationOptions: Options = [["", "Todos"], ...trips.map(({ slug, country }): [string, string] => [slug, country])];
export const priceOptions: Options = [["", "Cualquiera"], ...[2500, 3000, 4000].map((price): [string, string] => [`${price}`, `Hasta ${money(price)}`])];
export const daysOptions: Options = [["", "Cualquiera"], ["7", "Una semana"], ["10", "Hasta 10 días"], ["12", "Hasta 12 días"]];
