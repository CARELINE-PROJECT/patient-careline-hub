import { createFileRoute } from "@tanstack/react-router";
import { staticRouteHead } from "@/i18n/head";
import { SecurityContent } from "@/components/site/SecurityContent";

export const Route = createFileRoute("/$locale/security")({
  staticData: { sitemap: true },
  head: ({ params }) => staticRouteHead("security", "/security", params.locale),
  component: SecurityContent,
});
