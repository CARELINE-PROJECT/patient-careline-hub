import { useState } from "react";
import { publicAssetUrl } from "@/lib/assets";
import { organizations as logoCatalog } from "@/config/organizations";
import { normalize, type Organisation } from "@/config/healthOrganisations";
import { BannerLogo } from "./BannerLogo";

const ALIASES: Record<string, string> = { "gavi, l'alliance du vaccin": "gavi", "federation internationale de la croix-rouge (ficr)": "federation internationale de la croix-rouge", "ordre national des medecins de madagascar": "ordre national des medecins madagascar", "la chaine de l'espoir": "la chaine de l’espoir" };
const logoByName = new Map(logoCatalog.filter(o => o.logo).map(o => [normalize(o.name), o.logo as string]));
const fetchedLogos = Object.fromEntries(Object.entries(import.meta.glob<{ url: string }>("../../assets/organisations/*.asset.json", { eager: true, import: "default" })).map(([path, asset]) => [path.split("/").pop()!.split(".")[0], publicAssetUrl(asset)]));
const logoFor = (o: Organisation) => { const n = normalize(o.nom); return (o.deja_sur_la_page ? logoByName.get(ALIASES[n] ?? n) : undefined) ?? fetchedLogos[o.id] ?? null; };
const PALETTE = ["bg-rose-100 text-rose-800", "bg-sky-100 text-sky-800", "bg-emerald-100 text-emerald-800", "bg-amber-100 text-amber-900", "bg-violet-100 text-violet-800", "bg-teal-100 text-teal-800", "bg-orange-100 text-orange-900", "bg-indigo-100 text-indigo-800"];
export const organisationTone = (code = "") => PALETTE[[...code].reduce((a, c) => a + c.charCodeAt(0), 0) % PALETTE.length];
const initials = (n: string) => n.replace(/\(.*?\)/g, "").split(/[\s-]+/).filter(w => /^\p{L}/u.test(w) && w.length > 2).slice(0, 2).map(w => w[0]).join("").toUpperCase() || n.slice(0, 2).toUpperCase();

export function OrganisationIdentity({ o, banner = false }: { o: Organisation; banner?: boolean }) {
  const [failed, setFailed] = useState(false);
  const logo = logoFor(o);
  if (banner) return <BannerLogo src={logo ?? undefined} fallback={initials(o.nom)} />;
  if (logo && !failed) return <span className="flex size-14 shrink-0 items-center justify-center rounded-md border border-border bg-white p-1.5"><img src={logo} alt="" width={56} height={56} loading="lazy" onError={() => setFailed(true)} className="max-h-full max-w-full object-contain" /></span>;
  return <span aria-hidden="true" className={`flex size-14 shrink-0 items-center justify-center rounded-md font-display text-lg ${organisationTone(o.categories_codes[0])}`}>{initials(o.nom)}</span>;
}

