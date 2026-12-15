import { useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Search, X } from "lucide-react";
import { useI18n } from "@/i18n";
import { startupCopy, startupCountry } from "@/i18n/startups";
import { visibleStartups, startupLogos, startupTaxonomy, matchesStartup, type StartupFilters } from "@/config/startups";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Flag } from "./Flag";
import { LocalizedLink } from "./LocalizedLink";
import { SearchableFilter } from "./SearchableFilter";
import { Section } from "./primitives";

export function StartupsPage({ filters, descriptions }: { filters: StartupFilters; descriptions: Record<string, string> }) {
  const { locale } = useI18n();
  const copy = startupCopy(locale);
  const c = copy.ui;
  const navigate = useNavigate();
  const items = visibleStartups();
  const countries = [...new Set(items.map(s => s.country.code))].sort((a, b) => {
    const first = startupCountry(a, locale), second = startupCountry(b, locale);
    return first < second ? -1 : first > second ? 1 : 0;
  });
  const tally = (pick: (s: (typeof items)[number]) => string) => items.reduce<Record<string, number>>((acc, s) => { const k = pick(s); acc[k] = (acc[k] ?? 0) + 1; return acc; }, {});
  const byContinent = tally(s => s.continent), byCountry = tally(s => s.country.code), byDomain = tally(s => s.domain);
  const count = items.filter(s => matchesStartup(s, filters)).length;
  const update = (changes: StartupFilters) => {
    const next = { ...filters, ...changes };
    const search = Object.fromEntries(Object.entries(next).filter(([, value]) => value));
    void navigate({ to: locale === "fr" ? "/$locale/start-up" : "/$locale/startups", params: { locale }, search, replace: true, resetScroll: false });
  };
  const label = (type: "domains" | "continents", key: string) => copy[type][key] ?? startupTaxonomy[type].find(d => d.key === key)?.[locale === "fr" ? "fr" : "en"] ?? key;

  return <article>
    <Section className="pb-2 pt-8 md:pb-3 md:pt-10">
      <h1 className="max-w-4xl font-display text-3xl leading-tight text-branddeep sm:text-4xl">{c.title}</h1>
      <p className="mt-4 max-w-4xl leading-relaxed text-muted-foreground">{c.intro}</p>
    </Section>
    <Section className="pb-8 pt-2 md:pb-10 md:pt-3">
      <div data-testid="startup-sticky-filters" className="sticky top-[var(--sticky-header-offset,5.25rem)] z-30 -mx-5 grid grid-cols-3 gap-2 border-b border-border bg-background/95 px-5 pb-3 pt-4 shadow-sm backdrop-blur-xl sm:-mx-8 sm:grid-cols-2 sm:gap-4 sm:px-8 lg:grid-cols-4">
        <label className="col-span-3 grid gap-2 text-sm font-medium text-branddeep sm:col-span-2 lg:col-span-1"><span className="truncate">{c.search}</span><span className="relative"><Search className="absolute start-3 top-3 size-4 text-muted-foreground" aria-hidden="true" /><Input type="search" value={filters.q ?? ""} onChange={e => update({ q: e.target.value })} className="h-10 ps-9" placeholder={c.search} /></span></label>
        {([{ key: "continent", title: c.continent, options: startupTaxonomy.continents.map(d => ({ value: d.key, text: `${label("continents", d.key)} (${byContinent[d.key] ?? 0})` })) }, { key: "pays", title: c.country, options: countries.map(code => ({ value: code, text: `${startupCountry(code, locale)} (${byCountry[code] ?? 0})`, flag: code })) }, { key: "domaine", title: c.domain, options: startupTaxonomy.domains.map(d => ({ value: d.key, text: `${label("domains", d.key)} (${byDomain[d.key] ?? 0})` })) }] as const).map(f => <SearchableFilter key={f.key} label={f.title} allText={c.all} value={filters[f.key] ?? ""} options={f.options} onChange={v => update({ [f.key]: v })} searchText={locale === "fr" ? "Rechercher…" : "Search…"} />)}
      </div>
      <div className="my-5 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-muted-foreground" aria-live="polite">{count} {c.results}</p>{Object.values(filters).some(Boolean) && <Button variant="ghost" size="sm" onClick={() => update({ q: "", pays: "", continent: "", domaine: "" })}><X />{c.reset}</Button>}</div>
      {count === 0 && <p className="py-8 text-muted-foreground">{c.empty}</p>}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map(s => <article key={s.slug} id={s.slug} data-startup={s.slug} hidden={!matchesStartup(s, filters)} className="scroll-mt-28 rounded-lg border border-border bg-card p-5">
          <div className="flex min-h-14 items-center gap-4">
            {startupLogos[s.slug] ? <img src={startupLogos[s.slug]?.src} alt={s.name} width={56} height={56} loading="lazy" className="size-14 shrink-0 object-contain" /> : <span className="flex size-14 shrink-0 items-center justify-center rounded-md bg-brand font-display text-lg text-primary-foreground" aria-hidden="true">{s.name.split(/\s+/).map(n => n[0]).join("").slice(0, 2)}</span>}
            <div className="min-w-0"><h2 className="break-words font-display text-lg text-branddeep">{s.name}</h2><p className="mt-1 flex items-center gap-2 text-xs text-muted-foreground"><Flag code={s.country.code} className="h-4 w-6 shrink-0" />{startupCountry(s.country.code, locale)}</p></div>
          </div>
          <p className="mt-4 text-xs font-medium text-brand">{label("domains", s.domain)}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{descriptions[s.slug]}</p>
          {s.website ? <Button asChild variant="link" className="mt-3 h-auto max-w-full whitespace-normal px-0 text-start"><a href={s.website} target="_blank" rel="noopener noreferrer nofollow">{c.official}<ArrowUpRight aria-hidden="true" /></a></Button> : null}
        </article>)}
      </div>
      <div className="mt-9 border-t border-border pt-6"><p className="max-w-4xl text-xs leading-relaxed text-muted-foreground">{c.legal}</p><Button asChild variant="outline" className="mt-5 h-auto min-h-10 whitespace-normal"><LocalizedLink to="/contact"><Mail />{c.propose}</LocalizedLink></Button></div>
    </Section>
    <Section tone="muted"><h2 className="font-display text-2xl text-branddeep">{c.appointment}</h2><Button asChild className="mt-5 h-auto min-h-10 whitespace-normal"><LocalizedLink to="/request">{c.request}</LocalizedLink></Button></Section>
  </article>;
}