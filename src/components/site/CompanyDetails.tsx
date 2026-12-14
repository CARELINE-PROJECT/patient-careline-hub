import { siteConfig } from "@/config/site";
import { useI18n } from "@/i18n";
import { LocalizedLink } from "./LocalizedLink";

export function PublicationContact() {
  const { t } = useI18n();
  return (
    <div className="mt-3 space-y-4 text-sm leading-relaxed text-muted-foreground">
      <p><bdi>{siteConfig.company.director}</bdi>, {t("company.capacity")}.</p>
      <LocalizedLink to="/contact" className="block text-brand underline underline-offset-4">{t("footer.contactUs")}</LocalizedLink>
    </div>
  );
}
