import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Mail, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SearchableFilter, type FilterOption } from "./SearchableFilter";
import { Flag } from "./Flag";
import { LocalizedLink } from "./LocalizedLink";
import { useI18n } from "@/i18n";
import { useOrganisations } from "@/hooks/useOrganisations";
import { COUNTRY_REGION, REGION_CODES, continentRegion, filterOrganisations, normalize, type Organisation, type OrganisationFilters } from "@/config/healthOrganisations";
import { OrganisationIdentity, organisationTone as tone } from "./OrganisationIdentity";
import { healthCountry, healthDirectoryCopy } from "@/i18n/healthDirectory";

const PAGE = 24;
export function HealthOrganisationDirectory({ filters }: { filters: OrganisationFilters }) {
  const { locale } = useI18n();
  const c = healthDirectoryCopy(locale);
  const { meta, organisations } = useOrganisations();
  const navigate = useNavigate();
  const [query, setQuery] = useState(filters.q ?? "");
  const [shown, setShown] = useState(PAGE);
  const update = (patch: Partial<OrganisationFilters>) => {
    setShown(PAGE);
    navigate({ to: ".", search: (prev: Record<string, unknown>) => { const next = { ...prev, ...patch } as Record<string, unknown>; for (const k of Object.keys(next)) if (!next[k]) delete next[k]; return next; }, replace: true, resetScroll: false, hash: "organizations" } as never);
  };
  useEffect(() => { setQuery(filters.q ?? ""); }, [filters.q]);
  useEffect(() => { if (query === (filters.q ?? "")) return; const t = setTimeout(() => update({ q: query || undefined }), 200); return () => clearTimeout(t); }, [query]); // eslint-disable-line react-hooks/exhaustive-deps

  const results = useMemo(() => filterOrganisations(organisations, filters), [organisations, filters]);
  const cats = (filters.cat ?? "").split(",").filter(Boolean);
  const catCounts = useMemo(() => Object.fromEntries(meta.categories.map(k => [k.code, organisations.filter(o => o.categories_codes.includes(k.code)).length])), [meta, organisations]);
  const countryOptions = useMemo<FilterOption[]>(() => {
    const counts = new Map<string, { n: number; region: string }>();
    for (const o of organisations) counts.set(o.pays_siege_code, { n: (counts.get(o.pays_siege_code)?.n ?? 0) + 1, region: continentRegion(o.continent_siege) });
    return [...counts].map(([code, v]) => ({ code, ...v, name: healthCountry(code, locale) }))
      .sort((a, b) => REGION_CODES.indexOf(a.region as never) - REGION_CODES.indexOf(b.region as never) || (a.name < b.name ? -1 : 1))
      .map(x => ({ value: x.code, flag: x.code, text: `${c.regions[x.region as keyof typeof c.regions]} · ${x.name} (${x.n})` }));
  }, [organisations, locale, c]);
  const zoneOptions = useMemo<FilterOption[]>(() => {
    const countries = [...new Set(organisations.flatMap(o => o.zones_codes).filter(z => COUNTRY_REGION[z]))].map(code => ({ value: code, flag: code, text: healthCountry(code, locale) })).sort((a, b) => a.text < b.text ? -1 : 1);
    return [...REGION_CODES.map(r => ({ value: r, text: c.regions[r] })), ...countries];
  }, [organisations, locale, c]);
  const typeOptions = meta.types.map(t => ({ value: t.code, text: c.types[t.code as keyof typeof c.types] ?? t.libelle }));
  const active = Boolean(filters.q || filters.cat || filters.pays || filters.zone || filters.type);
  const reset = () => { setQuery(""); update({ q: undefined, cat: undefined, pays: undefined, zone: undefined, type: undefined, mg: undefined }); };
  const count = (results.length === 1 ? c.ui.countOne : c.ui.count).replace("{n}", String(results.length)).replace("{total}", String(organisations.length));

  const controls = <div className="grid gap-4">
    <label className="grid gap-2 text-sm font-medium text-branddeep">{c.ui.search}
      <span className="relative"><Search className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" /><Input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={c.ui.searchPlaceholder} className="ps-9" /></span>
    </label>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <SearchableFilter label={c.ui.country} allText={c.ui.allCountries} value={filters.pays ?? ""} options={countryOptions} onChange={v => update({ pays: v || undefined })} searchText={c.ui.searchInList} emptyText={c.ui.noOption} />
      <SearchableFilter label={c.ui.zone} allText={c.ui.allZones} value={filters.zone ?? ""} options={zoneOptions} onChange={v => update({ zone: v || undefined })} searchText={c.ui.searchInList} emptyText={c.ui.noOption} />
      <SearchableFilter label={c.ui.type} allText={c.ui.allTypes} value={filters.type ?? ""} options={typeOptions} onChange={v => update({ type: v || undefined })} searchText={c.ui.searchInList} emptyText={c.ui.noOption} />
      <SearchableFilter label={c.ui.categories} allText="Toutes" value={cats[0] ?? ""} options={meta.categories.map(k => ({ value: k.code, text: `${c.categories[k.code as keyof typeof c.categories] ?? k.libelle} (${catCounts[k.code]})` }))} onChange={v => update({ cat: v || undefined })} searchText={c.ui.searchInList} emptyText={c.ui.noOption} />
    </div>
    {active && <Button type="button" variant="ghost" onClick={reset} className="justify-self-start"><RotateCcw aria-hidden="true" />{c.ui.reset}</Button>}
  </div>;

  return <section id="organizations" aria-labelledby="organizations-title" className="scroll-mt-20 border-t border-border bg-background px-5 py-10 sm:px-8 md:py-14">
    <div className="mx-auto max-w-6xl">
      <p className="text-sm font-medium text-brand">{c.ui.eyebrow}</p>
      <h2 id="organizations-title" className="mt-2 font-display text-3xl leading-tight text-branddeep">{c.ui.title}</h2>
      <p className="mt-2 max-w-3xl text-xs leading-relaxed text-muted-foreground">{c.ui.notice}</p>
      <div className="sticky top-16 z-20 mt-6 hidden rounded-lg border border-border bg-background/95 p-4 shadow-sm backdrop-blur md:block">{controls}</div>
      <div className="mt-6 md:hidden"><Sheet><SheetTrigger asChild><Button variant="outline" className="w-full"><SlidersHorizontal aria-hidden="true" />{c.ui.filters}{active && " •"}</Button></SheetTrigger>
        <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto"><SheetHeader><SheetTitle>{c.ui.filters}</SheetTitle></SheetHeader><div className="mt-4">{controls}</div></SheetContent></Sheet></div>
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <p aria-live="polite" className="min-w-0 text-sm font-medium text-branddeep">{count}</p>
        <label className="flex items-center gap-2 text-sm text-muted-foreground"><span className="sr-only sm:not-sr-only">{c.ui.sort}</span>
          <select value={filters.tri === "pays" ? "pays" : "nom"} onChange={e => update({ tri: e.target.value === "pays" ? "pays" : undefined })} className="h-9 rounded-md border border-input bg-background px-2 text-sm text-foreground"><option value="nom">{c.ui.sortName}</option><option value="pays">{c.ui.sortCountry}</option></select>
        </label>
      </div>
      {results.length === 0 ? <div className="mt-8 rounded-lg border border-dashed border-border p-8 text-center"><p className="text-branddeep">{c.ui.empty}</p><Button className="mt-4" variant="outline" onClick={reset}><RotateCcw aria-hidden="true" />{c.ui.reset}</Button></div> :
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{results.slice(0, shown).map(o => <li key={o.id} className="flex min-w-0 flex-col rounded-lg border border-border bg-card p-4">
        <div className="flex min-w-0 gap-3"><OrganisationIdentity o={o} /><div className="min-w-0"><h3 className="font-display text-base leading-snug text-branddeep">{o.nom}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"><Flag code={o.pays_siege_code} className="h-3 w-[1.125rem] shrink-0" /><span className="truncate">{healthCountry(o.pays_siege_code, locale)} · {c.types[o.type_code as keyof typeof c.types] ?? o.type}</span></p></div></div>
        <div className="mt-3 flex flex-wrap gap-1.5">{o.categories_codes.slice(0, 3).map(k => <span key={k} className={`rounded-full px-2 py-0.5 text-[11px] ${tone(k)}`}>{c.categories[k as keyof typeof c.categories] ?? k}</span>)}{o.categories_codes.length > 3 && <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">+{o.categories_codes.length - 3}</span>}</div>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{o.description}</p>
        <p className="mt-2 text-xs text-muted-foreground"><span className="font-medium">{c.ui.interventions} :</span> {o.zones_codes.map(z => z === "MONDE" || !COUNTRY_REGION[z] ? (c.regions[z as keyof typeof c.regions] ?? z) : healthCountry(z, locale)).join(", ")}</p>
        {o.site_web && <a href={o.site_web} target="_blank" rel="noopener noreferrer nofollow" className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-medium text-brand hover:underline focus-visible:outline-2 focus-visible:outline-brand">{c.ui.visit}<ArrowUpRight className="size-3.5" aria-hidden="true" /><span className="sr-only">: {o.nom}</span></a>}
      </li>)}</ul>}
      {shown < results.length && <div className="mt-6 text-center"><Button variant="outline" onClick={() => setShown(s => s + PAGE)}>{c.ui.more}</Button></div>}
      <div className="mt-8 border-t border-border pt-6"><Button asChild variant="outline" className="h-auto min-h-10 whitespace-normal"><LocalizedLink to="/contact" search={{ subject: c.ui.proposeSubject } as never}><Mail aria-hidden="true" />{c.ui.propose}</LocalizedLink></Button></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", name: c.ui.title, numberOfItems: results.length, itemListElement: results.slice(0, shown).map((o, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "NGO", name: o.nom, ...(o.site_web ? { url: o.site_web } : {}) } })) }).replace(/</g, "\\u003c") }} />
    </div>
  </section>;
}
