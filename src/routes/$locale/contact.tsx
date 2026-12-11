import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail } from "lucide-react";
import { useI18n } from "@/i18n";
import { staticRouteHead } from "@/i18n/head";
import { siteConfig } from "@/config/site";
import { DemoNote, Glass, PageHero, Photo, Reveal, Section } from "@/components/site/primitives";
import { ContactForm } from "@/components/forms/ContactForm";
import { GlobalPresence } from "@/components/site/GlobalPresence";

export const Route = createFileRoute("/$locale/contact")({
  staticData: { sitemap: true },
  validateSearch: (raw: Record<string, unknown>): { subject?: string } => typeof raw["subject"] === "string" ? { subject: raw["subject"].slice(0, 160) } : {},
  head: ({ params }) => staticRouteHead("contact", "/contact", params.locale),
  component: Contact,
});

function Contact() {
  const { t } = useI18n();

  return (
    <>
      <PageHero eyebrow={t("contact.eyebrow")} title={t("contact.title")} lead={t("contact.lead")} />
      <Section className="pt-4 md:pt-5">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <ContactForm initialSubject={Route.useSearch().subject} />
          <Glass className="p-7">
            <h2 className="font-display text-lg tracking-tight text-branddeep">
              {t("contact.detailsTitle")}
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 text-brand" aria-hidden="true" />
                <a className="text-muted-foreground hover:text-branddeep" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 size-4 text-brand" aria-hidden="true" />
                <span className="text-muted-foreground">
                  {t("contact.hours")}: {t("site.supportHours")}
                </span>
              </li>
            </ul>
            <Reveal className="mt-6">
              <Photo photo="coordinatrice-careline-suivi-patient" />
            </Reveal>
            {/* <DemoNote>{t("site.contactDetailsPlaceholder")}</DemoNote> */}
          </Glass>
        </div>
      </Section>
      <GlobalPresence />
    </>
  );
}
