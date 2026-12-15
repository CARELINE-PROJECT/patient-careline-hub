# Tasks
- [x] Integrate supplied 313-startup catalog, translated in all 19 site languages, with localized page, searchable URL filters, distinct homepage banner, footer link, JSON-LD and sitemap; verify mobile and SSR.
- [x] Retrieve 276 available official startup logos and preserve supplied monthly refresh workflow (runs only from GitHub Actions).
- [x] Integrate supplied replacement logo in header/footer and derive favicon; verify desktop/mobile and asset loading.
- [x] Add press page with centrally confirmed figures and email contact.
- [x] Add transparent service-provider register without inventing contracts, processing locations or retention periods.
- [x] Document off-site Google Business, DMARC, directories and press tasks in README (actual execution needs owner accounts, DNS access and contracts).
- [x] Add Hebrew to all 108 public pages with Israel flag, RTL, localized metadata and searchable country menu; verified pages, mobile layout and Hebrew sitemap.
- [x] Add all 26 requested Arabic-speaking countries to the country-language menu, preserving existing languages; tested Qatar → Arabic and all country mappings.
- [x] All forms: display the complete canonical specialty catalog with search, especially /fr/request; verify all sibling forms.
- [x] Replace Security in header with Humanitarian; localized page “La santé pour tous, sans frontières” with colorful photos and organization directory; Security retained in footer; breadcrumb fixed.
- [x] Colored-logo organization banner on all public pages immediately above the human-assistance section; neutral directory wording, no partnership claims.
- [x] Official logos retrieved for 7 more organizations (ACF, Chaîne de l'Espoir, Douleurs Sans Frontières, Helen Keller, IRC, MSF, Rotary); 5 without findable official logo render as name tiles (PIH, SALFA, ASOS, AMC-MAD, Ordre des Médecins).
- [x] Header order: Spécialités before services; services label renamed “Service Doc” (French).
- [x] All forms: all countries with a search box above the list; selection and filtering verified on Request, Professionals and Services, tests pass.
- [x] Google city/postcode suggestions deferred: user chose to keep free-text city entry and public forms; no Google requests implemented.
- [x] Specialties directory: verify every specialty title and guide link opens its dedicated page.
- [x] Homepage French: replace “Trouver un praticien” with “Recherchez un praticien” and “3 praticiens proposés” with “Plusieurs praticiens proposés”.
- [x] Language menu: replace all two-letter codes (GB, FR...) with drawn flags plus the language name.
- [x] Services: add several bright, joyful colorful photos without changing the offer or existing layout.
- [x] Build pages for all 72 catalog specialties (requested 79; catalog contains 72) with distinct images, specialty content, sources/verified videos where available, CTA, metadata and sitemap.
- [x] Header: replace Professionals with Specialties, retain Professionals in footer, remove About from header; include all About content in How it works and verify both menus and pages.
- [x] Remove social placeholder from Contact.
- [x] Present administrative services, independence and onboarding on Services with partner form.
- [x] Highlight practitioner benefits and free registration with no subscription or entry fee; verify pages and fee rules (form remains demonstration-only).
- [x] Add five proposed international locations on Contact, with accurate validation statuses, provider links and an accessible interactive world map.
- [x] Verify provider references, all five selections and desktop/mobile layouts without changing existing contact content; show address uncertainties, including the New York ZIP discrepancy.
- [x] Add the illustrated specialties directory and its footer link under Professionals.
- [x] Add a sourced eye-laser guide without prices, covering techniques and before/after care (French and English; other locales use the English guide with a visible language notice).
- [x] Integrate three verified educational YouTube videos and check both new pages, search, request navigation, mobile layout and actual playback of the French video.
- [x] Remove legal form and registered-office address from footer only, retaining legal-page identity.
- [x] Rename the +261 telephone label to “Centre d’appels mondial” everywhere it is rendered.
- [x] Reduce all homepage photo heights without changing other pages.
- [x] Add a scrolling section with the 50 software brands from the supplied list and verify assets and motion controls (49 retrieved identifiers; WeDoctor shown by name).
- [x] Add official company identity and director to relevant legal pages in all languages.
- [x] Add address and regional telephone contacts to contact page and footer.
- [x] Verify public pages and apply required package security update.
- [x] Replace "organisations" with "Patients" in the hero tagline in all 10 languages.
- [x] Update the health professionals statistic to more than 10 million in all languages.
- [x] Remove the "professional baseline / legal counsel" review notices from legal and security pages.
- [x] Replace sophie@careline.doctor with contact@careline.doctor everywhere.
- [x] Reduce the services page photo height.
- [x] Add a searchable full specialty list to the professionals partner form.
- [x] Make the footer imagery project an international, worldwide service reach.
- [x] Add an international GDPR / no-health-data mention to the security page in all languages.
- [x] Reduce the empty space below "Décrivez votre besoin" on the request page.
- [x] Re-arrange the other public pages so the main call to action stays above the fold.
- [x] Fix the partner software logos and verify the external public homepage in French: all 98 image instances load, including the six vendors in the user's screenshot.

- [x] Menu langues : drapeaux + 8 nouvelles langues (ja, ko, hi, tr, pl, sv, uk, id) — 18 au total, repli anglais pour les pages non traduites
- [x] Remove domiciliation provider names and website links from the Contact global-presence section.
- [x] Add the Antsirabe (Madagascar) registered office to the Contact global-presence section.
- [x] Remove status, type, disclaimer, per-address note and address-label wording from the Contact global-presence cards.
- [x] Fix Antsirabe and Dubai pins/labels overlapping on the Contact world map, especially on mobile.
- [x] Remove the "Services in use" / "Services considered" headings and their lists from the Contact location cards.
- [x] Remove all displayed telephone numbers (footer, contact page, legal notice) so public contact is email only.
- [x] Replace the New York location with Silicon Valley (Palo Alto) and Miami on the Contact global-presence section, and verify the seven cards, map points and labels.
- [x] Reduce the empty vertical space above the "Prénom" field on the form pages.
- [x] Show the "Facultatif" (optional) mention on the telephone field and on the company/society field in the forms.
- [x] Replace the Contact page emoji flags with drawn SVG flags so no two-letter country codes (MG, US, AE, GB, SG, HK) appear.

## SEO technical foundations (approved plan 2026-10-29)
- [x] Static prerender of all 18 public routes (vite.config.ts) + view-source verification
- [x] Canonicals and og:url → https://www.careline.doctor on all routes (verified in src/i18n/head.ts + siteConfig.url)
- [x] robots.txt rewrite (AI crawlers allowed, /request params + confirmation blocked, sitemap reference)
- [x] Dynamic sitemap.xml (router-derived helper, no lastmod)
- [x] public/llms.txt + public/llms-full.txt
- [ ] Performance: LCP image preload, lazy-load non-hero images, font swap (already), route code-splitting (native)
- [x] Breadcrumbs component + JSON-LD on internal pages; verify 404 page
- [ ] GTM + Consent Mode v2 wired to cookie banner; form_start/form_submit events; GSC/Bing meta {À CONFIRMER}
- [x] IndexNow key file + notification function
- [x] OG share image for the Humanitaire page (1200×630)

## SEO step 2 — languages, tags, structure (done 2026-10-30)
- [x] URL-based i18n: all 18 locales as /fr/ /en/ /nl/ ... subdirectories, root redirect by Accept-Language, hreflang + x-default, lang/dir attributes
- [x] 301 redirects from old URLs to /fr/ equivalents
- [x] Per-page tags: single H1, 50-60 char titles, 140-155 char descriptions (fr/en tuned), per-language canonical, OG/Twitter with dedicated 1200x630 images
- [x] Specialties: single list page; only ophthalmology dedicated
- [x] Centralized key figures (src/config/figures.ts); unconfirmed figures hidden
- [x] Logo strip: unconfirmed "100+" masked; connected-only mode ready
- [x] Sitemap: 324 URLs (18 pages × 18 locales) + hreflang xhtml:link
- [ ] {À CONFIRMER}: GTM ID, GSC/Bing verification codes, DNS careline.doctor, figure validation

## Images (étape images)
- [x] Photos renommées, WebP/JPG 480/960/1600, alt 18 langues, sitemap image:image, tableau de vérification
- [ ] Page /specialties : une image distincte par spécialité + une page dédiée par spécialité (description complète, CTA rendez-vous) — périmètre à confirmer (≈79 spécialités × 18 langues)

## Données structurées JSON-LD (étape suivante)
- [ ] Organization/WebSite, BreadcrumbList, MedicalWebPage, MedicalProcedure, MedicalCondition, Service, FAQPage — liste des fichiers et points ambigus à présenter avant de coder

## Page pilier et landing pages (prompt 5)
- [ ] Lire, lister fichiers et points ambigus avant de coder

## Laser pillar & contact (2026-10-30)
- [x] Laser pillar page /fr/chirurgie-laser-yeux with 301 from old guide
- [x] Contact: remove "envisagées" wording
- [x] Contact map: show each office regional action radius
- [x] Laser sub-pages (17, French)
- [ ] Quiz, guides hub, /fr/a-propos (+301 from /about), méthode éditoriale, choix chirurgien
- [ ] 79 specialty pages with distinct images
- [x] Logo affiché partout (header/footer)
- [x] Bouton langue : sans globe, drapeau plus grand, nom pays visible

## Current navigation request
- [x] Replace Companies in header with Startup and retain Companies in footer.
- [x] Append shared localized Security content after Services.

## Humanitarian directory
- [x] Filterable 301-organisation directory on Humanitaire
- [x] Startup banner title: « Les start-up qui transforment la médecine dans le monde, connectés avec Careline »
- [x] Humanitaire title: « La santé pour tous, sans frontières, connectés avec Careline »

## Homepage banner harmonization
- [x] Share partner-style bounded scrolling, speed, card finish and controls across all four homepage banners.
- [x] Add all 72 specialties above partners and all 301 associations after startups, using existing images/logos and localized directory links.
- [x] Verify desktop/mobile scrolling, pause, continuity, directory links and reduced-motion behavior.
- [x] Homepage: four banner titles replaced with the owner wording plus a smaller sub-title each, translated in all 19 languages; verified fr/en/he/ar/zh/es/hi and mobile.
- [x] Homepage banners: mix countries instead of grouping them, so several countries appear in a row while scrolling; verified DOM order and tests.
- [x] Spécialités : ne pas couper les visages

## Navigation et page Services
- [x] Placer Services avant Spécialités dans le header, sur ordinateur et mobile.
- [x] Placer le bloc Technologies Careline au-dessus des photos de la page Services.
- [x] Ajouter les capacités IA développées et intégrées par Careline dans « Nos moyens » de la page Étapes, traduites dans les 19 langues.

## Sécurité sur Services
- [x] Ajouter des visuels rassurants et un bloc « confidentialité dès la conception ».
- [x] Présenter SOC 2 Type I/II et les normes ISO comme exigences et objectifs, sans certification revendiquée, dans les 19 langues.
- [x] Start-up page: remove the 835 / 57 / 16 statistics block and the number from the title so the search bars sit higher; title harmonized in all 19 languages.
- [x] Specialties page: remove the highlighted "Laser des yeux Ophtalmologiste" banner from the first line and keep it as the first card of the directory grid below.

## Audit mobile complet
- [x] Contrôler les 1 820 URLs du sitemap à 320 px, les interactions mobiles et corriger tout débordement ou contenu tronqué.
- [x] Start-up : garder les barres de recherche et filtres visibles pendant le défilement des entreprises.
- [x] Spécialités : garder la recherche de spécialité visible pendant le défilement des cartes.
- [x] Professionnels : ajouter un bloc Communication 360 et les services associés, traduits dans les 19 langues.
- [x] Formulaires : détecter pays/ville, mémoriser les coordonnées non sensibles avec consentement, reprendre la spécialité de la page précédente et sélectionner « en cabinet » par défaut.
- [x] Contact : ne plus afficher contact@careline.doctor, lier vers le formulaire, supprimer Société et Sujet.
- [x] Supprimer les pages et liens Presse et Registre des prestataires techniques.

## Ajustements récents
- [x] Ajuster le décalage des barres de recherche fixes sous l'en-tête (Start-up, Spécialités, Humanitaire) pour que les titres ne soient plus coupés au défilement.
- [x] Masquer le badge « Edit with Lovable » sur le site publié.
- [x] Enrichir la page Professionnels avec des visuels et animations à fort impact marketing.
- [x] Remplacer le texte d’accueil par le positionnement administratif, le libre choix du praticien et l’absence de soin ou d’avis médical, dans les 19 langues.
- [x] Supprimer les mentions publiques d’informations provisoires, non vérifiées ou de partenariats à confirmer.
- [x] Ajouter « + » devant « 301 associations » dans le titre du bandeau d’accueil, dans les 19 langues.
- [x] Professionnels : placer Communication 360 en tête, retirer l’ancienne ouverture et l’offre gratuite, puis conserver le formulaire partenaire à droite avec l’image dessous.
