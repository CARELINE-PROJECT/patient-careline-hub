import { Bot, BrainCircuit, CalendarClock, Languages, MessagesSquare, Workflow } from "lucide-react";
import { Section, SectionHeading } from "@/components/site/primitives";
import { AiPowerVisual } from "@/components/site/AiPowerVisual";

const fr = {
  eyebrow: "Technologies Careline",
  title: "IA, agents IA et superpouvoirs Careline",
  lead: "Nos équipes développent en interne des technologies avancées qui démultiplient la capacité de votre secrétariat, tout en laissant chaque décision médicale au professionnel de santé.",
  items: [
    { icon: BrainCircuit, t: "Intelligence artificielle", d: "Analyse des demandes, orientation vers la bonne spécialité et priorisation administrative des dossiers." },
    { icon: Bot, t: "Agents IA autonomes", d: "Des agents qui préparent les dossiers, relancent, confirment et rappellent les rendez-vous, jour et nuit." },
    { icon: CalendarClock, t: "Synchronisation des agendas", d: "Connexion à vos outils de rendez-vous habituels, sans changer vos habitudes de travail." },
    { icon: Languages, t: "Multilingue instantané", d: "Échanges avec les patients du monde entier dans leur langue, avec relecture humaine." },
    { icon: MessagesSquare, t: "Assistance humaine augmentée", d: "Nos coordinateurs s'appuient sur l'IA pour répondre plus vite et plus précisément." },
    { icon: Workflow, t: "Automatisations sur mesure", d: "Flux administratifs et intégrations API conçus et maintenus par nos équipes techniques." },
  ],
};
const en: typeof fr = {
  eyebrow: "Careline technology",
  title: "AI, AI agents and Careline superpowers",
  lead: "Our teams build advanced technology in-house that multiplies your front office's capacity, while every medical decision stays with the healthcare professional.",
  items: [
    { icon: BrainCircuit, t: "Artificial intelligence", d: "Request analysis, routing to the right specialty and administrative prioritisation." },
    { icon: Bot, t: "Autonomous AI agents", d: "Agents that prepare files, follow up, confirm and remind appointments, day and night." },
    { icon: CalendarClock, t: "Calendar sync", d: "Connects to your usual booking tools without changing how you work." },
    { icon: Languages, t: "Instant multilingual", d: "Conversations with patients worldwide in their language, with human review." },
    { icon: MessagesSquare, t: "Augmented human support", d: "Our coordinators rely on AI to answer faster and more precisely." },
    { icon: Workflow, t: "Custom automation", d: "Administrative flows and API integrations built and maintained by our technical teams." },
  ],
};

export function AiPowersSection({ locale }: { locale: string }) {
  const c = locale === "fr" ? fr : en;
  return (
    <Section id="ai" tone="muted">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand">{c.eyebrow}</p>
          <SectionHeading title={c.title} lead={c.lead} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {c.items.map((it) => (
              <div key={it.t} className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-brand/50">
                <it.icon className="size-6 text-brand" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg text-branddeep">{it.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{it.d}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto w-full max-w-sm"><AiPowerVisual /></div>
      </div>
    </Section>
  );
}
