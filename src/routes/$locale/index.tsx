import { createFileRoute, } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Clock3,
  Ear,
  Globe2,
  HeartHandshake,
  Languages,
  Lock,
  Scale,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from "lucide-react";
import { ResponsivePhoto } from "@/components/site/ResponsivePhoto";
import { useI18n } from "@/i18n";
import { LocalizedLink } from "@/components/site/LocalizedLink";
import { staticRouteHead } from "@/i18n/head";
import { isFigureConfirmed } from "@/config/figures";
import {
  AuroraBackdrop,
  DemoNote,
  Eyebrow,
  FeatureCard,
  Glass,
  Section,
  SectionHeading,
  Photo,
  Reveal,
} from "@/components/site/primitives";
import { CTASection } from "@/components/site/CTASection";
import { SoftwarePartners } from "@/components/site/SoftwarePartners";
import { StartupsBanner } from "@/components/site/StartupsBanner";
import { SpecialtiesBanner, AssociationsBanner } from "@/components/site/HomeDirectoryBanners";

export const Route = createFileRoute("/$locale/")({
  staticData: { sitemap: true },
  head: ({ params }) => {
    const base = staticRouteHead("home", "/", params.locale);
    return {
      ...base,
      links: [
        ...base.links,
      ],
    };
  },
  component: Home,
});

function Home() {
  const { t } = useI18n();
  const confirmedStats = (
    [
      { key: "countries", value: t("site.stats.countries"), label: t("stats.countries"), icon: Globe2 },
      { key: "professionals", value: t("site.stats.professionals"), label: t("stats.professionals"), icon: Stethoscope },
      { key: "appointments", value: t("site.stats.appointments"), label: t("stats.appointments"), icon: CalendarCheck },
      { key: "availability", value: t("site.stats.availability"), label: t("stats.availability"), icon: Clock3 },
    ] as const
  ).filter((s) => isFigureConfirmed(s.key));

  const steps = [1, 2, 3, 4].map((n) => ({
    n,
    title: t(`how.s${n}t`),
    description: t(`how.s${n}d`),
  }));

  const serviceIcons = [
    Stethoscope,
    CalendarCheck,
    HeartHandshake,
    Sparkles,
    Users,
    Building2,
    Globe2,
    Languages,
    ShieldCheck,
    Ear,
  ];

  const advantages = [
    { icon: <Ear className="size-5" />, t: t("advantages.a1t"), d: t("advantages.a1d") },
    { icon: <Users className="size-5" />, t: t("advantages.a2t"), d: t("advantages.a2d") },
    { icon: <Globe2 className="size-5" />, t: t("advantages.a3t"), d: t("advantages.a3d") },
    { icon: <Scale className="size-5" />, t: t("advantages.a4t"), d: t("advantages.a4d") },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60 bg-secondary/40 px-5 py-10 sm:px-8 md:py-12">
        <AuroraBackdrop />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div className="anim-rise">
            <Eyebrow>{t("hero.badge")}</Eyebrow>
            <h1 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-branddeep sm:text-5xl md:text-[3.6rem]">
              {t("hero.title")}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("hero.subtitle")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LocalizedLink
                to="/request"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                {t("nav.request")}
                <ArrowRight className="size-4" aria-hidden="true" />
              </LocalizedLink>
              <LocalizedLink
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-6 py-3.5 text-sm font-medium text-branddeep transition-colors hover:bg-secondary"
              >
                {t("nav.discover")}
              </LocalizedLink>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              {[
                { icon: <Lock className="size-4" />, label: t("hero.trust1") },
                { icon: <Languages className="size-4" />, label: t("hero.trust2") },
                { icon: <Globe2 className="size-4" />, label: t("hero.trust3") },
              ].map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <span className="text-brand" aria-hidden="true">
                    {item.icon}
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md pb-8 lg:max-w-sm">
            <div className="overflow-hidden rounded-[2rem] border border-border/70 shadow-[0_40px_80px_-40px_rgba(16,49,56,0.55)]">
              <ResponsivePhoto id="coordinatrice-careline-rendez-vous-ophtalmologiste" priority sizes="(min-width: 1024px) 24rem, 100vw" className="h-60 w-full object-cover sm:h-72 lg:h-80" />
            </div>
            <Glass className="anim-float absolute bottom-0 left-4 w-[17rem] max-w-[calc(100%-2rem)] p-4 sm:left-auto sm:right-0">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {t("hero.cardTitle")}
              </p>
              <p className="mt-2 font-display text-lg text-branddeep">{t("hero.matched")}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-secondary px-3 py-1 text-brand">
                  {t("hero.inClinic")}
                </span>
                <span className="rounded-full bg-secondary px-3 py-1 text-brand">
                  {t("hero.teleconsult")}
                </span>
                <span className="rounded-full bg-secondary px-3 py-1 text-brand">
                  {t("hero.inDays")}
                </span>
              </div>
              <p className="mt-3 text-[0.7rem] text-muted-foreground">{t("hero.demoNote")}</p>
            </Glass>
          </div>
        </div>
      </section>

      {/* Key figures — only figures confirmed in src/config/figures.ts are shown */}
      {confirmedStats.length > 0 && (
        <Section className="py-10 md:py-12">
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {confirmedStats.map((s, i) => (
              <Reveal key={s.key} delay={i * 90}>
                <Glass className="flex h-full flex-col items-center p-6 text-center">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-secondary text-brand">
                    <s.icon className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mt-4 font-display text-3xl tracking-tight text-brand sm:text-4xl">{s.value}</p>
                  <p className="mt-2 text-sm leading-snug text-muted-foreground">{s.label}</p>
                </Glass>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <SpecialtiesBanner />
      <SoftwarePartners />
      <StartupsBanner />
      <AssociationsBanner />

      {/* How it works */}
      <Section tone="muted">
        <SectionHeading eyebrow={t("how.eyebrow")} title={t("how.title")} lead={t("how.lead")} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <Reveal>
            <Photo photo="patient-demande-rendez-vous-telephone" imgClassName="h-44 sm:h-52 lg:h-60" />
          </Reveal>
          <Reveal delay={140}>
            <Photo photo="ophtalmologiste-accueil-patient-consultation" imgClassName="h-44 sm:h-52 lg:h-60" />
          </Reveal>
        </div>
        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.n}>
              <Glass className="h-full p-6">
                <span className="flex size-10 items-center justify-center rounded-2xl bg-brand font-display text-lg text-primary-foreground">
                  {step.n}
                </span>
                <h3 className="mt-4 font-display text-lg tracking-tight text-branddeep">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </Glass>
            </li>
          ))}
        </ol>
      </Section>

      {/* Services */}
      <Section>
        <SectionHeading
          eyebrow={t("services.eyebrow")}
          title={t("services.title")}
          lead={t("services.lead")}
        />
        <Reveal className="mx-auto mt-8 max-w-2xl">
          <Photo photo="coordinatrice-careline-suivi-patient" imgClassName="h-44 sm:h-56 lg:h-64" />
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceIcons.map((Icon, i) => (
            <FeatureCard
              key={i}
              icon={<Icon className="size-5" />}
              title={t(`services.i${i + 1}t`)}
              description={t(`services.i${i + 1}d`)}
            />
          ))}
        </div>
      </Section>

      {/* Advantages */}
      <Section tone="muted">
        <SectionHeading eyebrow={t("advantages.eyebrow")} title={t("advantages.title")} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((a) => (
            <FeatureCard key={a.t} icon={a.icon} title={a.t} description={a.d} />
          ))}
        </div>
      </Section>

      {/* Security teaser */}
      <Section tone="deep">
        <AuroraBackdrop invert />
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <SectionHeading
            invert
            eyebrow={t("security.eyebrow")}
            title={t("security.title")}
            lead={t("security.lead")}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[1, 2, 3, 4].map((n) => (
              <FeatureCard
                key={n}
                invert
                icon={<ShieldCheck className="size-5" />}
                title={t(`security.s${n}t`)}
                description={t(`security.s${n}d`)}
              />
            ))}
            <LocalizedLink
              to="/security"
              className="inline-flex items-center gap-2 text-sm font-medium text-aqua underline underline-offset-4"
            >
              {t("nav.security")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </LocalizedLink>
          </div>
        </div>
      </Section>

      {/* Audiences */}
      <Section>
        <Reveal className="mx-auto mb-8 max-w-2xl">
          <Photo photo="equipe-careline-internationale-reunion" imgClassName="h-44 sm:h-56 lg:h-64" />
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-2">
          {[
            {
              to: "/professionals" as const,
              eyebrow: t("professionals.eyebrow"),
              title: t("professionals.title"),
              lead: t("professionals.lead"),
              cta: t("professionals.cta"),
              icon: <Stethoscope className="size-5" />,
            },
            {
              to: "/companies" as const,
              eyebrow: t("corporations.eyebrow"),
              title: t("corporations.title"),
              lead: t("corporations.lead"),
              cta: t("corporations.cta"),
              icon: <Building2 className="size-5" />,
            },
          ].map((card) => (
            <Glass key={card.to} className="p-8">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-secondary text-brand">
                {card.icon}
              </span>
              <p className="mt-5 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {card.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl tracking-tight text-branddeep">
                {card.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{card.lead}</p>
              <LocalizedLink
                to={card.to}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand px-5 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-secondary"
              >
                {card.cta}
                <ArrowRight className="size-4" aria-hidden="true" />
              </LocalizedLink>
            </Glass>
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
