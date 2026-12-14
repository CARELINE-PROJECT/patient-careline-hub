import { BarChart3, CalendarCheck2, FileText, Globe2, Languages, MapPin, MessagesSquare, PhoneCall, Search, ShieldCheck, Sparkles, Star, Workflow } from "lucide-react";
import { useI18n } from "@/i18n";
import { communication360Copy } from "@/i18n/communication360";
import { Button } from "@/components/ui/button";
import { Section, SectionHeading } from "./primitives";

const icons = [MapPin, Search, Sparkles, Globe2, Workflow, PhoneCall, CalendarCheck2, MessagesSquare, FileText, Star, Languages, BarChart3];

export function Communication360() {
  const { locale } = useI18n();
  const c = communication360Copy(locale);

  return (
    <Section id="communication-360" className="scroll-mt-24">
      <SectionHeading eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {c.items.map(([title, description], index) => {
          const Icon = icons[index] ?? Globe2;
          return (
            <article key={title} className="min-w-0 rounded-lg border border-border bg-card p-5">
              <Icon className="size-6 shrink-0 text-brand" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl leading-tight text-branddeep">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </article>
          );
        })}
      </div>
      <div className="mt-8 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex min-w-0 max-w-3xl items-start gap-2 text-sm leading-relaxed text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
          {c.note}
        </p>
        <Button asChild className="h-auto min-h-11 shrink-0 whitespace-normal">
          <a href="#partner">{c.cta}</a>
        </Button>
      </div>
    </Section>
  );
}
