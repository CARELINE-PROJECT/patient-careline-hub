<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep official company identity in siteConfig, with localized legal identity overrides in i18n/company and shared contact rendering, so public pages cannot drift between languages. Public contact stays email-only: never display phone numbers.
- Keep software vendor data and asset provenance in a shared catalog and render the localized homepage strip separately; this keeps vendor identities distinct from confirmed integrations.
- Keep the health-organization directory and official-logo provenance in a separate shared catalog, rendered as a directory on Humanitaire and a homepage-only scrolling strip (no global footer banner); listing an organization must never infer a partnership or endorsement.
- Keep practitioner registration terms in a shared configuration separate from administrative service pricing, and use shared administrative-service copy for practitioner benefits, homepage service summaries and metadata to prevent contradictory offer claims.
- Resolve Lovable asset pointers through the shared publicAssetUrl helper against the working Lovable published origin; the externally hosted custom domain does not serve the asset gateway.
- Reuse the canonical specialty IDs and translations for the public directory; keep patient guide content, source provenance and verified video IDs separate from route presentation to avoid inconsistent medical claims.
- Load third-party patient videos only after an explicit play action through YouTube's privacy-enhanced embed; no third-party requests before the patient chooses to play.
- Keep global locations in a shared typed catalog with separate validation, representation and service-activation fields, the registered office sourced from siteConfig and no provider/website field for domiciliation services; render the Contact section independently using a local public-domain Natural Earth map, so unconfirmed proposals cannot drift into active-office claims or name a third-party office provider.
- Draw country flags as inline SVG from the shared Flag component keyed by ISO 3166-1 alpha-2 code; never use emoji flags, because systems without a flag font show bare two-letter codes instead of a flag.
- Keep country-to-language navigation in a shared catalog, separate from translation locales; multiple countries reuse the same localized URL without creating duplicate pages.
- Remember the country selector's presentation choice in browser storage, validate it against the URL locale after hydration, and never use it to determine page language; this preserves country identity without duplicate localized URLs.
- Use the shared CountryField and ISO country catalog for all form country inputs, localized with Intl.DisplayNames; preserve country-name payloads and keep city free-text until authenticated geographic suggestions are explicitly enabled.

## URL-based i18n (SEO step 2)
- Every public page lives under `src/routes/$locale/`; the locale comes from the URL, never from localStorage alone. `src/routes/index.tsx` 301-redirects `/` to the Accept-Language locale (default fr); `src/routes/$.tsx` and the `$locale` layout 301 legacy unprefixed URLs to `/fr/...`.
- Internal navigation uses `LocalizedLink` (locale-free `to`) or `useLocalePath()`; never raw `<Link to="/...">` for in-site links.
- Page head metadata comes from `staticRouteHead(key, path, locale)` / `specialtyPageHead(kind, locale)` — they emit the per-language canonical, og:locale, og:image and all supported hreflang + x-default links. Never hardcode a canonical.
- Key figures live in `src/config/figures.ts`; a figure with `confirmed: false` is hidden everywhere (pages, meta, llms.txt) until the owner validates it.
- Photos live in src/assets/photos as <descriptive-french-name>-{480,960,1600}.{webp,jpg} and render only through ResponsivePhoto with localized alts from src/i18n/imageAlts.ts; one catalog keeps file names, sizes, alt text and sitemap images consistent.
- Render About information through a shared AboutContent component on About and How it works, so localized company and operations content stays identical without importing route modules.
- Keep specialty detail descriptions, clinical scopes, exams, care options and verified resource provenance in a shared catalog keyed by canonical SpecialtyId; use one unnested detail route and enumerate its valid slugs in the sitemap and prerender list to avoid empty or duplicate pages.

- Keep Hebrew translations in dedicated static language catalogs with shared specialty IDs and laser slugs; medical source URLs and video IDs remain unchanged across translations.
- Source press figures from the confirmed figure catalog and keep technical-service observations separate from contractual processor claims; contracts cannot be inferred from integrations.
- Reuse the uploaded official logo asset through publicAssetUrl across public layouts and derive the local favicon from that same image to prevent brand drift.
- Keep the startup directory in static JSON catalogs, with route-loaded description translations separate from original records and logo provenance separate from commercial relationships; derive URLs, filters, banner and structured data from that catalog.

- Render security information through shared SecurityContent on Security and after Services; use a secondary heading when embedded to preserve one primary heading and identical localized content.
- Read the 301-organisation humanitarian directory only through useOrganisations(); filtering rules live in config/healthOrganisations so the JSON source can later become a database table without touching components.

- Use ScrollingBanner for the four homepage strips (specialties, software, startups, associations), sharing bounded width, card finish and 35 px/s speed independent of item count; this prevents mismatched motion.
- Reuse OrganisationIdentity for the humanitarian directory and homepage strip, preserving official logo provenance and fallback initials in one place.

- Source homepage vendor flags from softwareBrands.countryCode and association flags from the directory headquarters country code; reuse Flag to avoid divergent country mappings.
- Render homepage vendor, startup and association logos through BannerLogo with one fixed display area and object-contain; keep the humanitarian directory identity variant separate so banner sizing does not alter directory cards.
- Order homepage banner items with interleaveByGroup so consecutive cards come from different countries; keep that ordering in the catalog module (softwareBannerBrands, bannerOrganisationOrder, startupBannerItems) so it stays testable.
- Default ResponsivePhoto to top-aligned framing with explicit per-image overrides; specialty banner photos use contain to preserve complete faces at the shared card height.
