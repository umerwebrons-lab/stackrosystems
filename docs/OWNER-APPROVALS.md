# Items needing owner approval

1. **All prices** in `src/data/pricing.ts` are placeholders. Calculators show them as "indicative"; approve or replace before launch.
2. **Formation fee/timeline copy** (US LLC / UK LTD) is generic; confirm accuracy, and review legal disclaimers (not legal/tax advice).
3. **Registered agent / EIN assistance** are listed "subject to availability/eligibility" per the brief; confirm exact wording.
4. **Production domain** — `NEXT_PUBLIC_SITE_URL` defaults to `https://stackro.com` (assumption).
5. **Proposal form delivery** — the static site has no backend. Set `NEXT_PUBLIC_FORM_ENDPOINT` (Formspree/Basin/etc.) or move to a host with server routes. Until then the form runs in preview mode and sends nothing.
6. **Fonts**: Instrument Sans and JetBrains Mono are our choice, not taken from the logo files.
7. No services beyond brief §3 have been published. The brief text was truncated after "The logo" (§5); later sections were not available.
8. `public/robots.txt` and `public/sitemap.xml` are static and point at the GitHub Pages URL; update them when the production domain is set.
9. **Showcase interfaces** (CRM, SaaS analytics, mobile apps, POS) are in-house concept demos with fictional business names, labelled on the site as "not client work". Replace with real case studies once clients approve publication.
10. **AI features** (document reading, message classification, drafted replies) are presented as part of "Business workflow automation". The brief does not name AI separately, so confirm you want to offer it.
11. **Commitments made in the copy** that you must be able to keep: the client owns code, designs and accounts; releases every two weeks; new system run beside the old one; monthly report; fixed scope and written price; every automated step logged; a person replies to each enquiry.
12. **"Book a process review"** is now the main call to action. The copy does not say whether it is free. Decide, then add it.
13. **Cost of manual work planner** multiplies the visitor's own figures over 46 working weeks. It promises no saving.
14. **Failure demo** on the home page shows queues, retries, alerts, duplicate checks and scaling limits. Build these into delivered systems, or remove the matching scenario.
15. **System designer** outlines come from fixed rules in `src/data/blueprint.ts`. They give no price or timescale.
