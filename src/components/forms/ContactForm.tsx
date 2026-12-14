import { Honeypot } from "./Honeypot";
import { useState } from "react";
import { z } from "zod";
import { useI18n } from "@/i18n";
import { submitForm } from "@/lib/api";
import { useFormTracking } from "@/lib/analytics";
import { Glass, DemoNote } from "@/components/site/primitives";
import { ConsentField, SubmitBar, SubmitButton, TextAreaField, TextField } from "./fields";
import { SuccessPanel } from "./SuccessPanel";
import { useFormAutofill } from "./useFormAutofill";
import { rememberFormField } from "@/lib/formPrefill";

const initial = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
  consent: false,
};

export function ContactForm() {
  const { onFocusCapture, trackSubmit } = useFormTracking("contact");
  const { t, locale } = useI18n();
  const [values, setValues] = useState({ ...initial });
  useFormAutofill(setValues, locale);
  type FieldKey = keyof typeof initial;
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const schema = z.object({
    firstName: z.string().trim().min(1, t("form.errors.required")).max(80, t("form.errors.tooLong")),
    lastName: z.string().trim().min(1, t("form.errors.required")).max(80, t("form.errors.tooLong")),
    email: z.string().trim().min(1, t("form.errors.required")).email(t("form.errors.email")).max(255),
    phone: z.string().trim().max(30, t("form.errors.tooLong")),
    message: z.string().trim().min(1, t("form.errors.required")).max(1000, t("form.errors.tooLong")),
    consent: z.literal(true, { errorMap: () => ({ message: t("form.errors.consent") }) }),
  });

  const set = (key: FieldKey) => (v: string) => {
    rememberFormField(key, v);
    setValues((prev) => ({ ...prev, [key]: v }));
  };
  const setBool = (key: FieldKey) => (v: boolean) => setValues((prev) => ({ ...prev, [key]: v }));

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
      document.getElementById(Object.keys(next)[0] ?? "")?.focus();
      return;
    }
    setErrors({});
    setLoading(true);
    trackSubmit();
    await submitForm("contact", parsed.data);
    setLoading(false);
    setDone(true);
  }

  if (done) {
    return (
      <SuccessPanel
        title={t("form.contactSuccess.title")}
        lead={t("form.contactSuccess.lead")}
        againLabel={t("form.contactSuccess.again")}
        onAgain={() => {
          setValues(initial);
          setDone(false);
        }}
      />
    );
  }

  return (
    <Glass className="px-6 pb-6 pt-4 sm:px-8 sm:pb-8 sm:pt-5">
      <form onFocusCapture={onFocusCapture} onSubmit={onSubmit} noValidate className="space-y-5">
        <Honeypot />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField id="firstName" label={t("form.firstName")} required autoComplete="given-name" value={values.firstName} onChange={set("firstName")} error={errors.firstName} />
          <TextField id="lastName" label={t("form.lastName")} required autoComplete="family-name" value={values.lastName} onChange={set("lastName")} error={errors.lastName} />
          <TextField id="email" type="email" label={t("form.email")} required autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
          <TextField id="phone" type="tel" label={t("form.phone")} hint={t("form.optional")} autoComplete="tel" value={values.phone} onChange={set("phone")} error={errors.phone} />
        </div>

        <TextAreaField id="message" label={t("form.message")} required value={values.message} onChange={set("message")} error={errors.message} />
        <p className="text-xs leading-relaxed text-muted-foreground">{t("form.warning")}</p>
        <ConsentField id="consent" checked={values.consent} onChange={setBool("consent")} label={t("form.consent")} error={errors.consent} />

        <SubmitBar>
          <SubmitButton loading={loading} loadingLabel={t("form.sending")}>
            {t("form.submitContact")}
          </SubmitButton>
        </SubmitBar>

        {/* <DemoNote>{t("form.demoNotice")}</DemoNote> */}
      </form>
    </Glass>
  );
}
