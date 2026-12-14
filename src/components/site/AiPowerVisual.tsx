import { Bot, BrainCircuit, CalendarCheck, Cpu, Globe2, Languages, ShieldCheck, Sparkles, Workflow, Zap } from "lucide-react";

const nodes = [
  { icon: BrainCircuit, label: "IA" },
  { icon: Bot, label: "Agents IA" },
  { icon: Workflow, label: "API" },
  { icon: CalendarCheck, label: "Agenda" },
  { icon: Languages, label: "19 langues" },
  { icon: ShieldCheck, label: "RGPD" },
  { icon: Cpu, label: "Logiciels" },
  { icon: Globe2, label: "24/7" },
];

/** Animated hero visual: Careline core powered by AI, software and AI agents. */
export function AiPowerVisual() {
  const r = 36; // % radius of orbit
  return (
    <div
      className="ai-visual relative aspect-square w-full overflow-hidden rounded-[2rem] border border-border/70 bg-branddeep shadow-[0_40px_80px_-40px_rgba(16,49,56,0.55)]"
      role="img"
      aria-label="Careline : IA, logiciels et agents IA connectés"
    >
      <div className="ai-grid absolute inset-0" aria-hidden="true" />
      <div className="ai-glow absolute inset-0" aria-hidden="true" />
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="50" cy="50" r={r} className="ai-ring" />
        <circle cx="50" cy="50" r="28" className="ai-ring ai-ring-rev" />
        {nodes.map((_, i) => {
          const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + r * Math.cos(a);
          const y = 50 + r * Math.sin(a);
          return (
            <g key={i}>
              <line x1="50" y1="50" x2={x} y2={y} className="ai-beam" />
              <circle r="0.9" className="ai-spark" style={{ animationDelay: `${i * 0.35}s` }}>
                <animateMotion dur="2.8s" begin={`${i * 0.35}s`} repeatCount="indefinite" path={`M${x},${y} L50,50`} />
              </circle>
            </g>
          );
        })}
      </svg>
      {nodes.map((n, i) => {
        const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
        return (
          <div
            key={n.label}
            className="ai-node absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
            style={{ left: `${50 + r * Math.cos(a)}%`, top: `${50 + r * Math.sin(a)}%`, animationDelay: `${i * 0.4}s` }}
          >
            <span className="flex size-9 items-center justify-center rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 text-primary-foreground backdrop-blur-sm sm:size-11">
              <n.icon className="size-4 sm:size-5" />
            </span>
            <span className="whitespace-nowrap text-[0.6rem] font-medium uppercase tracking-wider text-primary-foreground/85 sm:text-[0.65rem]">{n.label}</span>
          </div>
        );
      })}
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
        <span className="ai-core flex size-20 items-center justify-center rounded-full bg-brand text-primary-foreground sm:size-24">
          <Zap className="size-9 sm:size-10" />
        </span>
        <span className="mt-2 flex items-center gap-1 font-display text-sm text-primary-foreground">
          <Sparkles className="size-3.5" /> Careline AI
        </span>
      </div>
    </div>
  );
}
