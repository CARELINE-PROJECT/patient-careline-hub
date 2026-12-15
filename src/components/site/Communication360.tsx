import { BarChart3, CalendarCheck2, FileText, Globe2, Languages, MapPin, MessagesSquare, PhoneCall, Search, ShieldCheck, Sparkles, Star, Workflow } from "lucide-react";
import { useI18n } from "@/i18n";
import { communication360Copy } from "@/i18n/communication360";
import { Button } from "@/components/ui/button";
import { ResponsivePhoto } from "./ResponsivePhoto";
import { Eyebrow, Reveal } from "./primitives";

const icons = [MapPin, Search, Sparkles, Globe2, Workflow, PhoneCall, CalendarCheck2, MessagesSquare, FileText, Star, Languages, BarChart3];
const orbitIndexes = [0, 1, 2, 3, 5, 9] as const;

/** Communication 360 content; the Professionals page renders it as its opening section. */
export function Communication360() {
  const { locale } = useI18n();
  const c = communication360Copy(locale);
  const orbitNodes = orbitIndexes.map((idx) => ({
    label: (c.items[idx]?.[0] ?? "").split(/[&,/—–:-]/)[0]?.trim().split(/\s+/).slice(0, 2).join(" ") ?? "",
    icon: icons[idx] ?? Globe2,
  }));
  const r = 35;

  return (
    <div id="communication-360" className="min-w-0 scroll-mt-24">
      <div className="anim-rise">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <h1 className="mt-4 font-display text-4xl leading-[1.06] tracking-tight text-branddeep sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">{c.lead}</p>
      </div>
      <div className="mt-8 grid items-center gap-5 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Reveal>
          <div
            data-testid="communication-360-visual"
            className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-[2rem] border border-border/70 bg-branddeep shadow-[0_36px_80px_-40px_rgba(16,49,56,0.55)]"
            role="img"
            aria-label={c.title}
          >
            <div className="ai-grid absolute inset-0" aria-hidden="true" />
            <div className="ai-glow absolute inset-0" aria-hidden="true" />
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <circle cx="50" cy="50" r={r} className="ai-ring" />
              <circle cx="50" cy="50" r="24" className="ai-ring ai-ring-rev" />
              {orbitNodes.map((_, i) => {
                const a = (i / orbitNodes.length) * Math.PI * 2 - Math.PI / 2;
                const x = 50 + r * Math.cos(a);
                const y = 50 + r * Math.sin(a);
                return (
                  <g key={i}>
                    <line x1="50" y1="50" x2={x} y2={y} className="ai-beam" />
                    <circle r="0.95" className="ai-spark">
                      <animateMotion dur="3s" begin={`${i * 0.45}s`} repeatCount="indefinite" path={`M${x},${y} L50,50`} />
                    </circle>
                  </g>
                );
              })}
            </svg>
            {orbitNodes.map((n, i) => {
              const a = (i / orbitNodes.length) * Math.PI * 2 - Math.PI / 2;
              return (
                <div
                  key={i}
                  className="ai-node absolute flex max-w-[5.5rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 text-center"
                  style={{ left: `${50 + r * Math.cos(a)}%`, top: `${50 + r * Math.sin(a)}%`, animationDelay: `${i * 0.45}s` }}
                >
                  <span className="flex size-9 items-center justify-center rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 text-aqua backdrop-blur-sm sm:size-11">
                    <n.icon className="size-4 sm:size-5" />
                  </span>
                  <span className="line-clamp-1 text-[0.6rem] font-medium uppercase tracking-wider text-primary-foreground/90 sm:text-[0.65rem]">{n.label}</span>
                </div>
              );
            })}
            <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
              <span className="ai-core flex size-20 items-center justify-center rounded-full bg-brand font-display text-2xl font-semibold text-primary-foreground sm:size-24 sm:text-3xl">
                360°
              </span>
            </div>
          </div>
        </Reveal>
        <div className="grid gap-4">
          <Reveal delay={100}>
            <div className="group overflow-hidden rounded-2xl border border-border/70 shadow-sm">
              <ResponsivePhoto id="coordinatrice-careline-rendez-vous-ophtalmologiste" priority sizes="(min-width: 1024px) 30vw, (min-width: 640px) 55vw, 100vw" className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
            </div>
          </Reveal>
          <Reveal delay={180}>
            <div className="group overflow-hidden rounded-2xl border border-border/70 shadow-sm">
              <ResponsivePhoto id="patient-demande-rendez-vous-telephone" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 55vw, 100vw" className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
            </div>
          </Reveal>
        </div>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {c.items.map(([title, description], index) => {
          const Icon = icons[index] ?? Globe2;
          return (
            <Reveal key={title} delay={(index % 2) * 70} className="h-full">
              <article className="group h-full min-w-0 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-md">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-secondary text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-primary-foreground" aria-hidden="true">
                  <Icon className="size-5 shrink-0" strokeWidth={1.7} />
                </span>
                <h2 className="mt-4 font-display text-xl leading-tight text-branddeep">{title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
      <div className="mt-8 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex min-w-0 max-w-3xl items-start gap-2 text-sm leading-relaxed text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
          {c.note}
        </p>
        <Button asChild className="h-auto min-h-11 shrink-0 whitespace-normal lg:hidden">
          <a href="#partner">{c.cta}</a>
        </Button>
      </div>
    </div>
  );
}
