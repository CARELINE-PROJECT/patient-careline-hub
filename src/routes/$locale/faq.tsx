import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/i18n";
import { staticRouteHead } from "@/i18n/head";
import { PageHero, Section } from "@/components/site/primitives";
import { HeroActions } from "@/components/site/HeroActions";
import { CTASection } from "@/components/site/CTASection";
import { ContactAwareText } from "@/components/site/ContactAwareText";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/$locale/faq")({
  staticData: { sitemap: true },
  head: ({ params }) => staticRouteHead("faq", "/faq", params.locale),
  component: Faq,
});

function Faq() {
  const { t } = useI18n();
  const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  return (
    <>
      <PageHero eyebrow={t("faq.eyebrow")} title={t("faq.title")} actions={<HeroActions />} />
      <Section>
        <div className="max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {items.map((n) => (
              <AccordionItem key={n} value={`q${n}`}>
                <AccordionTrigger className="text-left font-display text-base text-branddeep">
                  {t(`faq.q${n}`)}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  <ContactAwareText text={t(`faq.a${n}`)} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>
      <CTASection />
    </>
  );
}
