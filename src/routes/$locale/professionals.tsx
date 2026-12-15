import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BriefcaseMedical,
  ClipboardCheck,
  Globe2,
  HeartHandshake,
  Layers,
  Sparkles,
  UserRoundCheck,
} from "lucide-react";
import { useI18n } from "@/i18n";
import { staticRouteHead } from "@/i18n/head";
import { AuroraBackdrop, Eyebrow, FeatureCard, Photo, Reveal, Section } from "@/components/site/primitives";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { PartnerRegistration } from "@/components/site/PartnerRegistration";
import { Communication360 } from "@/components/site/Communication360";
import { ResponsivePhoto } from "@/components/site/ResponsivePhoto";
import { Button } from "@/components/ui/button";
import { communication360Copy } from "@/i18n/communication360";

export const Route = createFileRoute("/$locale/professionals")({
  staticData: { sitemap: true },
  head: ({ params }) => staticRouteHead("professionals", "/professionals", params.locale),
  component: Professionals,
});

function Professionals() {
  const { t, locale } = useI18n();
  const comm = communication360Copy(locale);
  const icons = [Globe2, Layers, UserRoundCheck, ClipboardCheck, BriefcaseMedical, HeartHandshake];

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border/60 bg-branddeep px-5 pb-12 pt-10 text-primary-foreground sm:px-8 md:pb-16 md:pt-14">
        <div className="absolute inset-0 -z-20 opacity-20">
          <ResponsivePhoto id="equipe-careline-internationale-reunion" priority sizes="100vw" className="h-full w-full object-cover object-top" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-branddeep/95 via-branddeep/90 to-brand/75" aria-hidden="true" />
        <AuroraBackdrop invert />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <Eyebrow invert>{t("professionals.eyebrow")}</Eyebrow>
            <h1 className="anim-rise mt-5 font-display text-4xl leading-[1.06] tracking-tight text-primary-foreground sm:text-5xl md:text-[3.35rem]">
              {t("professionals.title")}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
              {t("professionals.lead")}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-auto min-h-11 max-w-full whitespace-normal bg-aqua px-5 py-3 text-branddeep hover:bg-aqua/90">
                <a href="#partner">{t("professionals.formTitle")}<ArrowRight aria-hidden="true" /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-auto min-h-11 max-w-full whitespace-normal border-primary-foreground/30 bg-primary-foreground/10 px-5 py-3 text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground">
                <a href="#communication-360"><Sparkles aria-hidden="true" />{comm.eyebrow}</a>
              </Button>
            </div>
            <div className="mt-6 max-w-2xl"><PartnerRegistration invert /></div>
          </div>
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <Reveal>
              <Photo
                photo="ophtalmologiste-accueil-patient-consultation"
                priority
                imgClassName="aspect-[4/3] w-full object-cover object-top"
              />
            </Reveal>
            <Reveal delay={160} className="mt-4 sm:ml-auto sm:-mt-16 sm:w-2/3">
              <div className="overflow-hidden rounded-2xl border-2 border-primary-foreground/25 bg-branddeep shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:-translate-y-1">
                <ResponsivePhoto id="services-accueil-colore" sizes="(min-width: 1024px) 28vw, 80vw" className="aspect-[16/10] w-full object-cover object-top" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <Section id="partner" className="scroll-mt-24 pt-8 md:pt-12">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
          <div>
            <h2 className="font-display text-2xl leading-tight tracking-tight text-branddeep sm:text-3xl">
              {t("professionals.formTitle")}
            </h2>
            <div className="mt-3">
              <PartnerForm />
            </div>
          </div>
          <div className="grid gap-5 lg:pt-6">
            <Reveal>
              <Photo
                photo="coordinatrice-careline-suivi-patient"
                imgClassName="aspect-[4/3] w-full object-cover object-top"
              />
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              <Reveal delay={100}>
                <div className="group overflow-hidden rounded-2xl border border-border/70 shadow-sm transition-transform duration-500 hover:-translate-y-1">
                  <ResponsivePhoto id="services-equipe-joyeuse" sizes="(min-width: 1024px) 22vw, 50vw" className="aspect-[4/3] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                </div>
              </Reveal>
              <Reveal delay={180}>
                <div className="group overflow-hidden rounded-2xl border border-border/70 shadow-sm transition-transform duration-500 hover:-translate-y-1">
                  <ResponsivePhoto id="services-coordination-coloree" sizes="(min-width: 1024px) 22vw, 50vw" className="aspect-[4/3] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>
      <Section tone="muted">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {icons.map((Icon, i) => (
            <Reveal key={i} delay={(i % 3) * 80} className="h-full transition-transform duration-300 hover:-translate-y-1">
              <FeatureCard
                icon={<Icon className="size-5" />}
                title={t(`professionals.b${i + 1}t`)}
                description={t(`professionals.b${i + 1}d`)}
              />
            </Reveal>
          ))}
        </div>
      </Section>
      <Communication360 />
    </>
  );
}
