import { Honeypot } from "./Honeypot";
import { useEffect, useState } from "react";
import { z } from "zod";
import { AlertTriangle } from "lucide-react";
import { useI18n } from "@/i18n";
import { submitForm } from "@/lib/api";
import { useFormTracking } from "@/lib/analytics";
import { Glass, DemoNote } from "@/components/site/primitives";
import {
  ConsentField,
  SelectField,
  SubmitBar,
  SubmitButton,
  TextAreaField,
  TextField,
} from "./fields";
import { SuccessPanel } from "./SuccessPanel";
import { CountryField } from "./CountryField";
import { SpecialtyField } from "./SpecialtyField";
import { useFormAutofill } from "./useFormAutofill";
import { appointmentInitialValues, consumePreviousSpecialty, rememberFormField } from "@/lib/formPrefill";
import { specialtyLabels } from "@/i18n/specialties";
import type { SpecialtyId } from "@/config/specialties";

export function AppointmentForm({ initialSpecialty }: { initialSpecialty?: SpecialtyId | undefined } = {}) {
  const { onFocusCapture, trackSubmit } = useFormTracking("appointment_request");
  const { t, locale } = useI18n();
  const [values, setValues] = useState({ ...appointmentInitialValues });
  type FieldKey = keyof typeof appointmentInitialValues;
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [loading, setLoading] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  const schema = z.object({
    firstName: z.string().trim().min(1, t("form.errors.required")).max(80, t("form.errors.tooLong")),
    lastName: z.string().trim().min(1, t("form.errors.required")).max(80, t("form.errors.tooLong")),
    email: z.string().trim().min(1, t("form.errors.required")).email(t("form.errors.email")).max(255),
    phone: z
      .string()
      .trim()
      .max(30, t("form.errors.tooLong"))
      .refine((v) => v === "" || /^[+0-9 ().-]{6,}$/.test(v), t("form.errors.phone")),
    city: z.string().trim().min(1, t("form.errors.required")).max(120, t("form.errors.tooLong")),
    country: z.string().trim().min(1, t("form.errors.required")).max(120, t("form.errors.tooLong")),
    practitionerType: z.string().min(1, t("form.errors.required")),
    reason: z.string().trim().min(1, t("form.errors.required")).max(1000, t("form.errors.tooLong")),
    period: z.string().trim().max(160, t("form.errors.tooLong")),
    preference: z.string().min(1, t("form.errors.required")),
    additional: z.string().trim().max(1000, t("form.errors.tooLong")),
    consent: z.literal(true, { errorMap: () => ({ message: t("form.errors.consent") }) }),
  });

  useFormAutofill(setValues, locale);
  useEffect(() => {
    const previous = consumePreviousSpecialty();
    const id = initialSpecialty ?? previous;
    if (!id) return;
    setValues((current) => current.practitionerType ? current : { ...current, practitionerType: specialtyLabels[locale][id] });
  }, [initialSpecialty, locale]);

  const set = (key: FieldKey) => (v: string) => {
    rememberFormField(key, v);
    setValues((prev) => ({ ...prev, [key]: v }));
  };
  const setBool = (key: FieldKey) => (v: boolean) => setValues((prev) => ({ ...prev, [key]: v }));

  const preferenceOptions = ["clinic", "remote", "any"].map((k) => ({
    value: k,
    label: t(`preference.${k}`),
  }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<FieldKey, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]) as FieldKey;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      const first = document.getElementById(Object.keys(next)[0] ?? "");
      if (first) {
        first.scrollIntoView({ behavior: "smooth", block: "center" });
        first.focus({ preventScroll: true });
      }
      return;
    }
    setErrors({});
    setLoading(true);
    trackSubmit();
    const result = await submitForm("appointment", parsed.data);
    setLoading(false);
    setReference(result.reference);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (reference) {
    return (
      <SuccessPanel
        title={t("form.success.title")}
        lead={t("form.success.lead")}
        referenceLabel={t("form.success.number")}
        reference={reference}
        detail={t("form.success.detail")}
        keepNote={t("form.success.keep")}
        againLabel={t("form.success.again")}
        onAgain={() => {
          setValues({ ...appointmentInitialValues });
          setReference(null);
        }}
      />
    );
  }

  return (
    <Glass className="px-5 pb-5 pt-3 sm:px-6 sm:pb-6 sm:pt-4">
      <form onFocusCapture={onFocusCapture} onSubmit={onSubmit} noValidate className="space-y-3">
        <Honeypot />
        <div className="flex items-start gap-3 rounded-2xl border border-accent/40 bg-accent/10 p-3">
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-accent-foreground" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-accent-foreground">{t("form.warning")}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <TextField id="firstName" label={t("form.firstName")} required autoComplete="given-name" value={values.firstName} onChange={set("firstName")} error={errors.firstName} />
          <TextField id="lastName" label={t("form.lastName")} required autoComplete="family-name" value={values.lastName} onChange={set("lastName")} error={errors.lastName} />
          <TextField id="email" type="email" label={t("form.email")} required autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
          <TextField id="phone" type="tel" label={t("form.phone")} hint={t("form.optional")} autoComplete="tel" value={values.phone} onChange={set("phone")} error={errors.phone} />
          <TextField id="city" label={t("form.city")} required autoComplete="address-level2" value={values.city} onChange={set("city")} error={errors.city} />
          <CountryField id="country" label={t("form.country")} required value={values.country} onChange={set("country")} error={errors.country} />
          <SpecialtyField id="practitionerType" label={t("form.specialty")} required value={values.practitionerType} onChange={set("practitionerType")} error={errors.practitionerType} />
          <SelectField id="preference" label={t("form.preference")} required placeholder={t("form.select")} options={preferenceOptions} value={values.preference} onChange={set("preference")} error={errors.preference} />
          <TextField id="period" label={t("form.period")} hint={t("form.optional")} value={values.period} onChange={set("period")} error={errors.period} className="sm:col-span-2" />
        </div>

        <TextAreaField id="reason" label={t("form.reason")} required rows={3} value={values.reason} onChange={set("reason")} error={errors.reason} />
        <TextAreaField id="additional" label={t("form.additional")} rows={2} value={values.additional} onChange={set("additional")} error={errors.additional} />

        <SubmitBar>
          <ConsentField id="consent" checked={values.consent} onChange={setBool("consent")} label={t("form.consent")} error={errors.consent} />
          <SubmitButton className="mt-3" loading={loading} loadingLabel={t("form.sending")}>
            {t("form.submit")}
          </SubmitButton>
        </SubmitBar>

        {/* <DemoNote>{t("form.demoNotice")}</DemoNote> */}
      </form>
    </Glass>
  );
}
