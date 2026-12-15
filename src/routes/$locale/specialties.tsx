import { useState } from "react";
import { createFileRoute, } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { useI18n } from "@/i18n";
import { LocalizedLink } from "@/components/site/LocalizedLink";
import { specialtyLabels, specialtyUi } from "@/i18n/specialties";
import { specialtyPageCopy, specialtyPageHead } from "@/i18n/specialtyPages";
import { filterSpecialties } from "@/config/specialtyDirectory";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ResponsivePhoto } from "@/components/site/ResponsivePhoto";
import { specialtyPath, specialtyPhoto } from "@/content/specialtyDetail";

export const Route = createFileRoute("/$locale/specialties")({ staticData: { sitemap: true }, head: ({ params }) => specialtyPageHead("directory", params.locale), component: Specialties });

function Specialties() {
  const { locale, t } = useI18n();
  const c = specialtyPageCopy(locale);
  const [query, setQuery] = useState("");
  const labels = specialtyLabels[locale];
  const matches = filterSpecialties(labels, query);
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const showLaser = normalize(c.eyeTitle).includes(normalize(query));
  const total = matches.length + (showLaser ? 1 : 0);
  return <>
    <section className="border-b border-border bg-secondary/40 px-5 py-6 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-display text-3xl leading-tight text-branddeep sm:text-4xl">{c.title}</h1>
      </div>
    </section>
    <section className="px-5 py-7 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div data-testid="specialty-sticky-search" className="sticky top-[var(--sticky-header-offset,5.25rem)] z-30 -mx-5 bg-background/95 px-5 pb-3 pt-4 shadow-sm backdrop-blur-xl sm:-mx-8 sm:px-8">
          <div className="relative max-w-xl">
            <Search className="pointer-events-none absolute start-3 top-3 size-4 text-muted-foreground" aria-hidden="true" />
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={specialtyUi[locale].placeholder} aria-label={specialtyUi[locale].placeholder} className="h-10 ps-10" />
          </div>
        </div>
        <p role="status" className="mt-3 text-sm text-muted-foreground">{specialtyUi[locale].results.replace("{count}", String(total))}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {showLaser && <article className="overflow-hidden rounded-lg border border-border bg-card">
            <ResponsivePhoto id="chirurgie-laser-yeux-ophtalmologiste" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3] h-auto w-full object-cover" />
            <div className="p-4">
              <h2 className="min-h-12 font-display text-lg leading-snug text-branddeep"><LocalizedLink to="/chirurgie-laser-yeux" className="hover:underline">{c.eyeTitle}</LocalizedLink></h2>
              <Button asChild variant="link" className="mt-1 h-auto justify-start whitespace-normal px-0 text-start">
                <LocalizedLink to="/chirurgie-laser-yeux">{c.guide}<ArrowRight aria-hidden="true" /></LocalizedLink>
              </Button>
            </div>
          </article>}
          {matches.map((id) => <article key={id} className="overflow-hidden rounded-lg border border-border bg-card">
            <ResponsivePhoto id={specialtyPhoto(id)} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3] h-auto w-full object-cover" />
            <div className="p-4">
              <h2 className="min-h-12 font-display text-lg leading-snug text-branddeep"><LocalizedLink to={specialtyPath(id)} className="hover:underline">{labels[id]}</LocalizedLink></h2>
              <Button asChild variant="link" className="mt-1 h-auto justify-start whitespace-normal px-0 text-start">
                <LocalizedLink to={specialtyPath(id)}>{c.guide}<ArrowRight aria-hidden="true" /></LocalizedLink>
              </Button>
            </div>
          </article>)}
        </div>
        {!total && <p className="py-8 text-muted-foreground">{specialtyUi[locale].none}</p>}
      </div>
    </section>
  </>;
}