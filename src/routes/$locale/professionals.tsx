import { createFileRoute } from "@tanstack/react-router";
import {
  BriefcaseMedical,
  ClipboardCheck,
  Globe2,
  HeartHandshake,
  Layers,
  UserRoundCheck,
} from "lucide-react";
import { useI18n } from "@/i18n";
import { staticRouteHead } from "@/i18n/head";
import { FeatureCard, Photo, Reveal, Section } from "@/components/site/primitives";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { Communication360 } from "@/components/site/Communication360";

export const Route = createFileRoute("/$locale/professionals")({
  staticData: { sitemap: true },
  head: ({ params }) => staticRouteHead("professionals", "/professionals", params.locale),
  component: Professionals,
});

function Professionals() {
  const { t } = useI18n();
  const icons = [Globe2, Layers, UserRoundCheck, ClipboardCheck, BriefcaseMedical, HeartHandshake];

  return (
    <Section className="pt-8 md:pt-10">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,26rem)] xl:grid-cols-[minmax(0,1fr)_28rem]">
        <div className="min-w-0">
          <Communication360 />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {icons.map((Icon, i) => (
              <Reveal key={i} delay={(i % 2) * 80} className="h-full transition-transform duration-300 hover:-translate-y-1">
                <FeatureCard
                  icon={<Icon className="size-5" />}
                  title={t(`professionals.b${i + 1}t`)}
                  description={t(`professionals.b${i + 1}d`)}
                />
              </Reveal>
            ))}
          </div>
        </div>
        <aside
          id="partner"
          data-testid="partner-sticky-form"
          aria-labelledby="partner-form-title"
          className="min-w-0 scroll-mt-24 lg:sticky lg:top-[calc(var(--sticky-header-offset,5.25rem)+1rem)] lg:max-h-[calc(100dvh-var(--sticky-header-offset,5.25rem)-2rem)] lg:overflow-y-auto lg:overscroll-contain lg:pe-1"
        >
          <h2 id="partner-form-title" className="font-display text-2xl leading-tight tracking-tight text-branddeep sm:text-3xl">
            {t("professionals.formTitle")}
          </h2>
          <div className="mt-3">
            <PartnerForm />
          </div>
          <Photo
            photo="coordinatrice-careline-suivi-patient"
            className="mt-5"
            imgClassName="aspect-[4/3] w-full object-cover object-top"
          />
        </aside>
      </div>
    </Section>
  );
}
