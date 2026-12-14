import { Fragment } from "react";
import { useI18n } from "@/i18n";
import type { LocaleCode } from "@/i18n/types";
import { LocalizedLink } from "./LocalizedLink";

export const contactSentenceByLocale: Record<LocaleCode, string> = {
  fr: "Contactez-nous via le formulaire Careline.",
  en: "Contact us through the Careline contact form.",
  nl: "Neem contact op via het Careline-contactformulier.",
  de: "Kontaktieren Sie uns über das Careline-Kontaktformular.",
  es: "Contáctenos mediante el formulario de Careline.",
  it: "Contattateci tramite il modulo di contatto Careline.",
  pt: "Contacte-nos através do formulário Careline.",
  ar: "تواصلوا معنا عبر نموذج اتصال Careline.",
  he: "צרו קשר דרך טופס יצירת הקשר של Careline.",
  zh: "请通过 Careline 联系表单与我们联系。",
  ru: "Свяжитесь с нами через контактную форму Careline.",
  ja: "Carelineのお問い合わせフォームからご連絡ください。",
  ko: "Careline 문의 양식을 통해 연락해 주세요.",
  hi: "Careline संपर्क फ़ॉर्म के माध्यम से हमसे संपर्क करें।",
  tr: "Careline iletişim formu aracılığıyla bize ulaşın.",
  pl: "Skontaktuj się z nami przez formularz Careline.",
  sv: "Kontakta oss via Carelines kontaktformulär.",
  uk: "Зв’яжіться з нами через контактну форму Careline.",
  id: "Hubungi kami melalui formulir kontak Careline.",
};

/** Replaces legacy public-email sentences with a localized contact-page link. */
export function ContactAwareText({ text }: { text: string }) {
  const { locale } = useI18n();
  const sentences = text.split(/(?<=[.!?。؟])\s+/u);
  if (!sentences.some((sentence) => /contact@careline\.doctor/i.test(sentence))) return text;
  return sentences.map((sentence, index) => (
    <Fragment key={`${index}-${sentence.slice(0, 24)}`}>
      {/contact@careline\.doctor/i.test(sentence) ? (
        <LocalizedLink to="/contact" className="font-medium text-brand underline underline-offset-4">
          {contactSentenceByLocale[locale]}
        </LocalizedLink>
      ) : sentence}
      {index < sentences.length - 1 ? " " : null}
    </Fragment>
  ));
}
