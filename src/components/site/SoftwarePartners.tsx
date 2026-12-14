import { softwareBrands, softwareDisplay } from "@/config/software";
import { isFigureConfirmed } from "@/config/figures";
import { useI18n } from "@/i18n";
import { softwareCompatibleLabel, softwareCopy, softwarePlainTitle } from "@/i18n/software";
import { ScrollingBanner, scrollingBannerCard } from "./ScrollingBanner";

export function SoftwarePartners() {
  const { locale } = useI18n();
  const copy = softwareCopy[locale];
  // "Compatible avec" mode: only confirmed connections. Numbered title only once the figure is validated.
  const brands = softwareDisplay.onlyConnected
    ? softwareBrands.filter((b) => softwareDisplay.connectedIds.includes(b.name))
    : softwareBrands;
  const title = softwareDisplay.onlyConnected
    ? softwareCompatibleLabel[locale]
    : isFigureConfirmed("softwarePartners")
      ? copy.title
      : softwarePlainTitle[locale];
  return <ScrollingBanner id="software-partners" title={title} items={brands} itemKey={brand => brand.name} note={copy.note}
    renderItem={(brand, duplicate) => <a href={brand.website} target="_blank" rel="noopener noreferrer" tabIndex={duplicate ? -1 : 0} className={scrollingBannerCard}>
      {brand.logo ? <img src={brand.logo} alt="" width={136} height={40} loading="lazy" className="h-10 w-full object-contain" /> : <span className="font-display text-xl text-branddeep">微医</span>}
      <span className="text-center text-sm font-medium leading-tight text-foreground">{brand.name}</span>
    </a>} />;
}
