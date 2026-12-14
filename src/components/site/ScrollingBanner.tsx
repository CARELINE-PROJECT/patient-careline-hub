import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { softwareCopy } from "@/i18n/software";
import { LocalizedLink } from "./LocalizedLink";
import "./ScrollingBanner.css";

export const scrollingBannerCard = "relative flex h-28 flex-col items-center justify-center gap-3 rounded-lg border border-border bg-card px-4 transition-colors hover:border-brand/50";

/** Same card height as the other strips, but the photo fills the card edge to edge. */
export const scrollingBannerPhotoCard = "relative flex h-28 w-full flex-col justify-end overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-brand/50";

/** One bounded strip and one pixels-per-second speed, independent of catalog length. */
export function ScrollingBanner<T>({ id, title, subtitle, items, itemKey, renderItem, link, note, heading = true }: {
  id: string; title: string; subtitle?: string; items: readonly T[]; itemKey: (item: T) => string;
  renderItem: (item: T, duplicate: boolean) => ReactNode;
  link?: { to: string; label: string; hash?: string }; note?: string; heading?: boolean;
}) {
  const { locale, t } = useI18n();
  const copy = softwareCopy[locale];
  const viewport = useRef<HTMLDivElement>(null);
  const group = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { setReduced(media.matches); setPaused(media.matches); };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const el = viewport.current;
    const list = group.current;
    if (!el || !list || paused || hovered || focused) return;
    let frame = 0;
    let last = 0;
    let position = el.scrollLeft;
    const tick = (time: number) => {
      if (last) position += Math.min(time - last, 50) * 0.035;
      last = time;
      const loopWidth = list.offsetWidth;
      if (loopWidth > 0) position %= loopWidth;
      el.scrollLeft = position;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused, hovered, focused]);
  const move = (direction: number) => {
    setPaused(true);
    viewport.current?.scrollBy({ left: direction * 400, behavior: reduced ? "instant" : "smooth" });
  };
  if (!items.length) return null;
  return <section id={id} aria-label={title} className="relative overflow-x-clip border-y border-border/60 bg-secondary/60 px-5 py-8 sm:px-8 md:py-10">
    <div className="mx-auto w-full max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {heading && <div className="min-w-0 flex-1 basis-64">
          <h2 className="font-display text-2xl leading-tight text-branddeep sm:text-3xl">{title}</h2>
          {subtitle && <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">{subtitle}</p>}
        </div>}
        <div className="flex flex-wrap items-center gap-3">
          {link && <LocalizedLink to={link.to} {...(link.hash ? { hash: link.hash } : {})} className="inline-flex items-center gap-2 text-sm text-brand hover:underline">{link.label}<ArrowRight className="size-4" aria-hidden="true" /></LocalizedLink>}
          <div className="flex items-center gap-2" dir="ltr">
            <Button variant="outline" size="icon" onClick={() => move(-1)} aria-label={t("ui.previous")} title={t("ui.previous")}><ChevronLeft /></Button>
            <Button variant="outline" size="icon" onClick={() => setPaused(value => !value)} aria-label={paused ? copy.play : copy.pause} title={paused ? copy.play : copy.pause}>{paused ? <Play /> : <Pause />}</Button>
            <Button variant="outline" size="icon" onClick={() => move(1)} aria-label={t("ui.next")} title={t("ui.next")}><ChevronRight /></Button>
          </div>
        </div>
      </div>
      <div ref={viewport} data-testid={`${id}-scroll`} className="banner-scroll mt-6 overflow-x-auto" dir="ltr"
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
        onTouchStart={() => setPaused(true)} onWheel={() => setPaused(true)}>
        <div className="flex w-max">
          {[false, true].map(duplicate => <ul key={String(duplicate)} ref={duplicate ? undefined : group} className="flex shrink-0 gap-4 pe-4" aria-hidden={duplicate || undefined}>
            {items.map(item => <li key={itemKey(item)} className="w-44 shrink-0">{renderItem(item, duplicate)}</li>)}
          </ul>)}
        </div>
      </div>
      {note && <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground">{note}</p>}
    </div>
  </section>;
}
