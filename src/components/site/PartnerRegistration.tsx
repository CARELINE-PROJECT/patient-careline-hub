import { CheckCircle2 } from "lucide-react";
import { useI18n } from "@/i18n";
import { administrativeServicesCopy } from "@/i18n/administrativeServices";
import { partnerTerms } from "@/config/partnerTerms";

export function PartnerRegistration({ invert }: { invert?: boolean | undefined } = {}) {
  const { locale } = useI18n();
  const c = administrativeServicesCopy(locale);
  const isFree = partnerTerms.registrationFee === 0 && partnerTerms.entryFee === 0 && !partnerTerms.subscriptionRequired;
  if (!isFree) return null;

  return (
    <div className={invert ? "flex items-start gap-3 rounded-xl border border-primary-foreground/15 border-l-2 border-l-aqua bg-primary-foreground/10 px-4 py-4 backdrop-blur-md" : "flex items-start gap-3 border-l-2 border-aqua bg-secondary/70 px-4 py-4"}>
      <CheckCircle2 className={invert ? "mt-0.5 size-5 shrink-0 text-aqua" : "mt-0.5 size-5 shrink-0 text-brand"} aria-hidden="true" />
      <div>
        <p className={invert ? "font-semibold text-primary-foreground" : "font-semibold text-branddeep"}>{c.freeTitle}</p>
        <p className={invert ? "mt-1 text-sm leading-relaxed text-primary-foreground/85" : "mt-1 text-sm leading-relaxed text-muted-foreground"}>{c.free}</p>
      </div>
    </div>
  );
}