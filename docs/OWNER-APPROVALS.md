# Items needing owner approval

1. **All prices** in `src/data/pricing.ts` are placeholders. Calculators show them as "indicative"; approve or replace before launch.
2. **Formation fee/timeline copy** (US LLC / UK LTD) is generic; confirm accuracy, and review legal disclaimers (not legal/tax advice).
3. **Registered agent / EIN assistance** are listed "subject to availability/eligibility" per the brief; confirm exact wording.
4. **Production domain** — `NEXT_PUBLIC_SITE_URL` defaults to `https://stackro.com` (assumption).
5. **Proposal form delivery** — the static site has no backend. Set `NEXT_PUBLIC_FORM_ENDPOINT` (Formspree/Basin/etc.) or move to a host with server routes. Until then the form runs in preview mode and sends nothing.
6. **Fonts** — Space Grotesk / JetBrains Mono are stand-ins for the logo typography.
7. No services beyond brief §3 have been published. The brief text was truncated after "The logo" (§5); later sections were not available.
8. `public/robots.txt` and `public/sitemap.xml` are static and point at the GitHub Pages URL; update them when the production domain is set.
9. **Showcase interfaces** (CRM, SaaS analytics, mobile apps, POS) are in-house concept demos with fictional business names, labelled on the site as "not client work". Replace with real case studies once clients approve publication.
