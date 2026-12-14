import { Bot, BrainCircuit, CalendarClock, Languages, MessagesSquare, Workflow } from "lucide-react";
import { Section, SectionHeading } from "@/components/site/primitives";
import { AiPowerVisual } from "@/components/site/AiPowerVisual";
import { aiPowersCopy } from "@/i18n/aiPowers";
import type { LocaleCode } from "@/i18n/types";

const icons = [BrainCircuit, Bot, CalendarClock, Languages, MessagesSquare, Workflow];

export function AiPowersContent({ locale }: { locale: LocaleCode }) {
  const c = aiPowersCopy(locale);
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand">{c.eyebrow}</p>
        <SectionHeading title={c.title} lead={c.lead} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {c.items.map(([title, desc], i) => {
            const Icon = icons[i] ?? BrainCircuit;
            return (
              <div key={title} className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-brand/50">
                <Icon className="size-6 text-brand" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg text-branddeep">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mx-auto w-full max-w-sm"><AiPowerVisual /></div>
    </div>
  );
}

export function AiPowersSection({ locale }: { locale: LocaleCode }) {
  return (
    <Section id="ai" tone="muted">
      <AiPowersContent locale={locale} />
    </Section>
  );
}
