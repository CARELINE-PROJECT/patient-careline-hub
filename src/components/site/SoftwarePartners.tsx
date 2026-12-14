import { softwareBrands, softwareDisplay } from "@/config/software";
import { useI18n } from "@/i18n";
import { softwareCopy } from "@/i18n/software";
import { homeBannersCopy } from "@/i18n/homeBanners";
import { ScrollingBanner, scrollingBannerCard } from "./ScrollingBanner";
import { Flag } from "./Flag";

export function SoftwarePartners() {
  const { locale } = useI18n();
  const copy = softwareCopy[locale];
  const b = homeBannersCopy(locale);
  // "Compatible avec" mode: only software with a confirmed, working connection.
  const brands = softwareDisplay.onlyConnected
    ? softwareBrands.filter((b) => softwareDisplay.connectedIds.includes(b.name))
    : softwareBrands;
  return <ScrollingBanner id="software-partners" title={b.software.title} subtitle={b.software.subtitle} items={brands} itemKey={brand => brand.name} note={copy.note}
    renderItem={(brand, duplicate) => <a href={brand.website} target="_blank" rel="noopener noreferrer" tabIndex={duplicate ? -1 : 0} className={scrollingBannerCard}>
      {brand.logo ? <img src={brand.logo} alt="" width={136} height={40} loading="lazy" className="h-10 w-full object-contain" /> : <span className="font-display text-xl text-branddeep">微医</span>}
      <span className="flex max-w-full items-center justify-center gap-1.5 text-sm font-medium leading-tight text-foreground"><Flag code={brand.countryCode} className="h-3.5 w-5 shrink-0" /><span className="min-w-0 text-center">{brand.name}</span></span>
    </a>} />;
}
