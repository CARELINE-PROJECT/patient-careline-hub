import { useI18n } from "@/i18n";
import { startupCopy, startupPath, startupCountry } from "@/i18n/startups";
import { startupBannerItems, startupLogos } from "@/config/startups";
import { homeBannersCopy } from "@/i18n/homeBanners";
import { LocalizedLink } from "./LocalizedLink";
import { Flag } from "./Flag";
import { ScrollingBanner, scrollingBannerCard } from "./ScrollingBanner";

export function StartupsBanner({ heading = true }: { heading?: boolean }) {
  const { locale } = useI18n();
  const c = startupCopy(locale).ui;
  const b = homeBannersCopy(locale);
  const items = startupBannerItems().slice(0, 42);
  return <ScrollingBanner id="startup-banner" title={b.startups.title} subtitle={b.startups.subtitle} heading={heading} items={items} itemKey={s => s.slug}
    link={{ to: startupPath(locale), label: c.explore }}
    renderItem={(s, duplicate) => <LocalizedLink to={startupPath(locale)} hash={s.slug} tabIndex={duplicate ? -1 : 0} className={scrollingBannerCard} title={s.name}>
      <span className="flex h-10 w-full items-center justify-center">{startupLogos[s.slug] ? <img src={startupLogos[s.slug]?.src} alt="" width={136} height={40} loading="lazy" className="h-10 w-full object-contain" /> : <span className="font-display text-lg text-branddeep">{s.name.slice(0, 2)}</span>}</span>
      <span className="flex max-w-full items-center gap-1.5 text-sm font-medium text-foreground"><Flag code={s.country.code} className="h-3.5 w-5 shrink-0" /><span className="truncate">{s.name}</span></span>
      <span className="sr-only">{startupCountry(s.country.code, locale)}</span>
    </LocalizedLink>} />;
}
