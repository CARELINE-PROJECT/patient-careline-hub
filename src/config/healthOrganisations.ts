import data from "@/data/organisations-sante-careline.json";
import { z } from "zod";
import { interleaveByGroup } from "@/lib/interleave";

export interface Organisation {
  id: string; nom: string; pays_siege: string; pays_siege_code: string; continent_siege: string;
  zones_intervention: string[]; zones_codes: string[]; type: string; type_code: string;
  categories: string[]; categories_codes: string[]; description: string; site_web: string;
  active_madagascar: boolean; deja_sur_la_page: boolean;
}
export interface OrganisationsMeta { categories: { code: string; libelle: string }[]; types: { code: string; libelle: string }[]; nombre: number }

/** Single data access point: swap this for a database query later without touching components. */
export function getOrganisations(): { meta: OrganisationsMeta; organisations: Organisation[] } {
  return data as unknown as { meta: OrganisationsMeta; organisations: Organisation[] };
}

export const REGION_CODES = ["MONDE", "AFR", "ASIE", "AMER", "MO", "EUR", "OCE"] as const;
const CONTINENT_REGION: Record<string, string> = { "Afrique": "AFR", "Asie": "ASIE", "Amériques": "AMER", "Moyen-Orient": "MO", "Europe": "EUR", "Océanie / Pacifique": "OCE" };
export const continentRegion = (continent: string) => CONTINENT_REGION[continent] ?? "EUR";
/** Region of each intervention country code present in the catalog. */
export const COUNTRY_REGION: Record<string, string> = {
  MG: "AFR", ET: "AFR", ZA: "AFR", KE: "AFR", UG: "AFR", CD: "AFR", SN: "AFR", ZW: "AFR",
  IN: "ASIE", NP: "ASIE", MY: "ASIE", JP: "ASIE", TW: "ASIE", KH: "ASIE", BD: "ASIE", PK: "ASIE", LA: "ASIE",
  US: "AMER", CA: "AMER", BR: "AMER", HT: "AMER", AR: "AMER", MX: "AMER",
  JO: "MO", IL: "MO", PS: "MO", LB: "MO", SA: "MO",
  DE: "EUR", FR: "EUR", GB: "EUR", CH: "EUR", AT: "EUR", NL: "EUR", IT: "EUR", NO: "EUR", BE: "EUR", ES: "EUR",
  AU: "OCE",
};

export const organisationSearchSchema = z.object({
  q: z.string().max(120).optional(), cat: z.string().max(200).optional(), pays: z.string().max(2).optional(),
  zone: z.string().max(6).optional(), type: z.string().max(6).optional(), mg: z.union([z.number(), z.string().max(1), z.boolean()]).optional(), tri: z.string().max(8).optional(),
});
export type OrganisationFilters = z.infer<typeof organisationSearchSchema>;

export const normalize = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function matchesZone(o: Organisation, zone: string): boolean {
  const codes = o.zones_codes;
  if ((REGION_CODES as readonly string[]).includes(zone)) {
    if (zone === "MONDE") return codes.includes("MONDE");
    return codes.some(c => c === "MONDE" || c === zone || COUNTRY_REGION[c] === zone);
  }
  return codes.includes(zone) || codes.includes("MONDE") || codes.includes(COUNTRY_REGION[zone] ?? "");
}

export function filterOrganisations(list: Organisation[], f: OrganisationFilters): Organisation[] {
  const q = normalize(f.q?.trim() ?? "");
  const cats = (f.cat ?? "").split(",").filter(Boolean);
  const out = list.filter(o =>
    (!q || normalize(`${o.nom} ${o.description}`).includes(q)) &&
    (!cats.length || o.categories_codes.some(c => cats.includes(c))) &&
    (!f.pays || o.pays_siege_code === f.pays) &&
    (!f.zone || matchesZone(o, f.zone)) &&
    (!f.type || o.type_code === f.type) &&
    (String(f.mg) !== "1" && f.mg !== true || o.active_madagascar));
  const byName = (a: Organisation, b: Organisation) => normalize(a.nom) < normalize(b.nom) ? -1 : normalize(a.nom) > normalize(b.nom) ? 1 : 0;
  return out.sort(f.tri === "pays" ? (a, b) => (a.pays_siege < b.pays_siege ? -1 : a.pays_siege > b.pays_siege ? 1 : byName(a, b)) : byName);
}

/**
 * Homepage strip order: organisations are mixed so the scrolling strip shows
 * many countries in a row, and two from the same country never sit together.
 */
export const bannerOrganisationOrder = (list: Organisation[]) => interleaveByGroup(list, (o) => o.pays_siege_code);
