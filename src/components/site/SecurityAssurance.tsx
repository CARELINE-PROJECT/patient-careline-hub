import { Cloud, FileCheck2, Fingerprint, LockKeyhole, Minimize2, ScanSearch, ShieldCheck, TimerReset } from "lucide-react";
import { useI18n } from "@/i18n";
import { securityAssuranceCopy } from "@/i18n/securityAssurance";
import { Glass, Photo, Section, SectionHeading } from "@/components/site/primitives";

const levelIcons = [Minimize2, LockKeyhole, ScanSearch];
const standardIcons = [FileCheck2, TimerReset, ShieldCheck, Fingerprint, Cloud];

export function SecurityAssurance() {
  const { locale } = useI18n();
  const c = securityAssuranceCopy[locale];

  return (
    <>
      <Section id="security-privacy" tone="muted">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Photo
            photo="securite-donnees-careline-protection"
            className="h-full"
            imgClassName="h-72 sm:h-80 lg:h-full lg:min-h-80"
          />
          <Glass className="flex h-full flex-col justify-center p-6 sm:p-8">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-brand" aria-hidden="true">
              <ShieldCheck className="size-7" strokeWidth={1.5} />
            </div>
            <h3 className="mt-5 font-display text-2xl leading-tight text-branddeep">{c.privacyTitle}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{c.privacyBody}</p>
          </Glass>
        </div>
        <h3 className="mt-10 font-display text-2xl text-branddeep">{c.levelsTitle}</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {c.levels.map(([title, body], index) => {
            const Icon = levelIcons[index] ?? ShieldCheck;
            return (
              <Glass key={title} className="p-5">
                <Icon className="size-6 text-brand" strokeWidth={1.5} aria-hidden="true" />
                <p className="mt-4 font-display text-lg text-branddeep">{title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </Glass>
            );
          })}
        </div>
      </Section>

      <Section id="security-frameworks">
        <SectionHeading eyebrow={c.standardsEyebrow} title={c.standardsTitle} lead={c.standardsLead} />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.standards.map(([title, body], index) => {
            const Icon = standardIcons[index] ?? ShieldCheck;
            return (
              <Glass key={title} className="flex h-full flex-col p-6">
                <Icon className="size-6 text-brand" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl text-branddeep">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
                <span className="mt-5 inline-flex w-fit rounded-full bg-secondary px-3 py-1 text-xs font-medium text-brand">{c.objective}</span>
              </Glass>
            );
          })}
        </div>
        <p className="mt-6 max-w-4xl text-xs leading-relaxed text-muted-foreground">{c.standardsNote}</p>
      </Section>
    </>
  );
}
