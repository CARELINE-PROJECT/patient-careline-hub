import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { isLocaleCode } from "@/i18n";

/**
 * Legacy deep URLs without a locale prefix (e.g. /specialties/laser-des-yeux,
 * /legal/notice) have permanently moved under /fr/.
 */
export const Route = createFileRoute("/$")({
  staticData: { sitemap: false },
  beforeLoad: ({ location }) => {
    if (location.pathname.startsWith("/lovable/")) return;
    const firstSegment = location.pathname.split("/")[1] ?? "";
    if (isLocaleCode(firstSegment)) throw notFound();
    throw redirect({ href: `/fr${location.pathname}`, statusCode: 301 });
  },
});
