import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/i18n";
import { staticRouteHead } from "@/i18n/head";
import { Glass } from "@/components/site/primitives";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { isSpecialtyId } from "@/lib/formPrefill";
import type { SpecialtyId } from "@/config/specialties";

export const Route = createFileRoute("/$locale/request")({
  staticData: { sitemap: true },
  validateSearch: (raw: Record<string, unknown>): { specialty?: SpecialtyId } => isSpecialtyId(raw["specialty"]) ? { specialty: raw["specialty"] } : {},
  head: ({ params }) => staticRouteHead("request", "/request", params.locale),
  component: RequestPage,
});

function RequestPage() {
  const { t } = useI18n();
  const { specialty } = Route.useSearch();

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-12 pt-6 sm:px-8 md:pb-16">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
        {t("request.eyebrow")}
      </p>
      <h1 className="mt-2 font-display text-2xl leading-tight tracking-tight text-branddeep sm:text-3xl">
        {t("request.title")}
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {t("request.lead")}
      </p>
      <div className="mt-4 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        <AppointmentForm initialSpecialty={specialty} />
        <Glass className="p-7">
          <h2 className="font-display text-lg tracking-tight text-branddeep">{t("how.eyebrow")}</h2>
          <ol className="mt-4 space-y-4">
            {[1, 2, 3, 4].map((n) => (
              <li key={n} className="flex gap-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-brand">
                  {n}
                </span>
                <div>
                  <p className="text-sm font-medium text-branddeep">{t(`how.s${n}t`)}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {t(`how.s${n}d`)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
            {t("footer.disclaimer")}
          </p>
        </Glass>
      </div>
    </div>
  );
}
