import catalog from "./healthDirectory.json";
import countries from "./healthDirectoryCountries.json";

export type HealthDirectoryCopy = typeof catalog.fr;
const all: Record<string, HealthDirectoryCopy> = catalog;
const names: Record<string, Record<string, string>> = countries;
export const healthDirectoryCopy = (locale: string) => all[locale] ?? catalog.en;
export const healthCountry = (code: string, locale: string) => names[locale]?.[code] ?? names["fr"]?.[code] ?? code;
