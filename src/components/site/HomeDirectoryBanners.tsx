import { useI18n } from "@/i18n";
import { directorySpecialties } from "@/config/specialtyDirectory";
import { specialtyPath, specialtyPhoto } from "@/content/specialtyDetail";
import { specialtyLabels } from "@/i18n/specialties";
import { specialtyPageCopy } from "@/i18n/specialtyPages";
import { homeBannersCopy } from "@/i18n/homeBanners";
import { humanitarianCopy } from "@/i18n/humanitarian";
import { useOrganisations } from "@/hooks/useOrganisations";
import { ResponsivePhoto } from "./ResponsivePhoto";
import { LocalizedLink } from "./LocalizedLink";
import { OrganisationIdentity } from "./OrganisationIdentity";
import { ScrollingBanner, scrollingBannerCard, scrollingBannerPhotoCard } from "./ScrollingBanner";
import { Flag } from "./Flag";
import { bannerOrganisationOrder } from "@/config/healthOrganisations";

export function SpecialtiesBanner() {
  const { locale } = useI18n();
  const c = specialtyPageCopy(locale);
  const b = homeBannersCopy(locale);
  const labels = specialtyLabels[locale];
  return <ScrollingBanner id="specialties-banner" title={b.specialties.title} subtitle={b.specialties.subtitle} items={directorySpecialties} itemKey={id => id}
    link={{ to: "/specialties", label: c.title }}
    renderItem={(id, duplicate) => <LocalizedLink to={specialtyPath(id)} tabIndex={duplicate ? -1 : 0} className={scrollingBannerPhotoCard} title={labels[id]}>
      <ResponsivePhoto id={specialtyPhoto(id)} decorative sizes="176px" className="absolute inset-0 h-full w-full object-contain" />
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-branddeep/95 via-branddeep/55 to-transparent" />
      <span className="relative line-clamp-2 px-3 pb-2.5 text-center text-sm font-medium leading-tight text-primary-foreground">{labels[id]}</span>
    </LocalizedLink>} />;
}

export function AssociationsBanner() {
  const { locale } = useI18n();
  const { organisations } = useOrganisations();
  const b = homeBannersCopy(locale);
  return <ScrollingBanner id="associations-banner" title={b.associations.title} subtitle={b.associations.subtitle} items={bannerOrganisationOrder(organisations)} itemKey={o => o.id}
    link={{ to: "/humanitaire", hash: "organizations", label: humanitarianCopy(locale).directory }}
    renderItem={(o, duplicate) => <LocalizedLink to="/humanitaire" hash="organizations" tabIndex={duplicate ? -1 : 0} className={scrollingBannerCard} title={o.nom}>
      <OrganisationIdentity o={o} banner />
      <span className="flex max-w-full items-center justify-center gap-1.5 text-sm font-medium leading-tight text-foreground"><Flag code={o.pays_siege_code} className="h-3.5 w-5 shrink-0" /><span className="line-clamp-2 min-w-0 text-center">{o.nom}</span></span>
    </LocalizedLink>} />;
}
