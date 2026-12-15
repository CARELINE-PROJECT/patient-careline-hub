import { useEffect, useRef, useState } from "react";

import { Menu, X } from "lucide-react";
import logoAsset from "@/assets/careline-logo-final.webp.asset.json";
import { publicAssetUrl } from "@/lib/assets";
import { useI18n } from "@/i18n";
import { LocalizedLink } from "@/components/site/LocalizedLink";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { siteConfig } from "@/config/site";
import { specialtyPageCopy } from "@/i18n/specialtyPages";
import { startupCopy, startupPath } from "@/i18n/startups";
import { humanitarianLabels } from "@/i18n/humanitarian";

const navItems = [
  { to: "/how-it-works", key: "nav.howItWorks" },
  { to: "/services", key: "nav.services" },
  { to: "/specialties", key: "hero.specialties" },
  { to: "/startups", key: "nav.corporations" },
  { to: "/humanitaire", key: "nav.security" },
  { to: "/contact", key: "nav.contact" },
] as const;

export function Header() {
  const { t, locale } = useI18n();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const update = () => {
      const height = Math.ceil(el.getBoundingClientRect().height);
      if (height > 0) document.documentElement.style.setProperty("--sticky-header-offset", `${height}px`);
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        {t("nav.discover")}
      </a>
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-5 py-3 sm:px-8">
        <LocalizedLink to="/" className="flex shrink-0 items-center" aria-label={siteConfig.name}>
          <img src={publicAssetUrl(logoAsset)} alt={`${siteConfig.name} — Global Health Solutions`} width={639} height={211} className="h-auto w-28 rounded-md sm:w-40 xl:w-44" />
        </LocalizedLink>

        <nav aria-label={t("ui.mainNavigation")} className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <LocalizedLink
              key={item.to}
              to={item.to === "/startups" ? startupPath(locale) : item.to}
              activeProps={{ className: "bg-secondary text-branddeep" }}
              className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-branddeep"
            >
              {item.to === "/startups" ? (locale === "fr" ? "Startup" : startupCopy(locale).ui.nav) : item.to === "/specialties" ? specialtyPageCopy(locale).directory : item.to === "/humanitaire" ? humanitarianLabels[locale] : t(item.key)}
            </LocalizedLink>
          ))}
        </nav>

        <div className="flex min-w-0 items-center justify-end gap-2">
          <LanguageSwitcher />
          <LocalizedLink
            to="/request"
            className="hidden shrink-0 whitespace-nowrap rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-branddeep sm:inline-flex"
          >
            {t("nav.requestShort")}
          </LocalizedLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? t("nav.close") : t("nav.menu")}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-branddeep lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border/60 bg-background lg:hidden">
          <nav aria-label={t("ui.mobileNavigation")} className="mx-auto flex w-full max-w-6xl flex-col px-5 py-3 sm:px-8">
            {navItems.map((item) => (
              <LocalizedLink
                key={item.to}
                to={item.to === "/startups" ? startupPath(locale) : item.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-branddeep hover:bg-secondary"
              >
                {item.to === "/startups" ? (locale === "fr" ? "Startup" : startupCopy(locale).ui.nav) : item.to === "/specialties" ? specialtyPageCopy(locale).directory : item.to === "/humanitaire" ? humanitarianLabels[locale] : t(item.key)}
              </LocalizedLink>
            ))}
            <LocalizedLink
              to="/faq"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 text-sm font-medium text-branddeep hover:bg-secondary"
            >
              {t("nav.faq")}
            </LocalizedLink>
            <LocalizedLink
              to="/request"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-brand px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
            >
              {t("nav.request")}
            </LocalizedLink>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground"
            >
              <X className="size-4" aria-hidden="true" />
              {t("nav.close")}
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
