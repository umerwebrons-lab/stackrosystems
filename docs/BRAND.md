# Stackro brand system

Logo kit lives in `public/brand/` (56 PNGs, used unmodified). Naming: `<layout>-<tone>-<width>.png`.

| Layout | Files | Use |
|---|---|---|
| icon | `icon-{mono,color-dark-bg,color-light-bg,white}-{64..1024}` | favicon, mobile menu, loaders, avatars |
| horizontal | `horizontal-{tone}-{400,800,1600}` | header, compact contexts |
| horizontal-tagline | `horizontal-tagline-{tone}-{600,1200,2400}` | footer, hero lockups, documents |
| stacked | `stacked-{tone}-{400,800,1600}` | menus, OG image, auth screens, light sections |

Tones: `color-dark-bg` (pale wordmark, for the ink background), `color-light-bg` (dark wordmark, for white/mist), `mono` (black), `white`.
Always pick files through `src/components/Logo.tsx`; never recolour or redraw the mark.

## Position
Stackro is an automation firm first: it finds where a team loses time and builds the system that fixes it. Software, company formation and marketing support that position. Avoid "best", invented results and client claims we can't show.

## Design system (`src/app/globals.css`)
- Neutral surfaces and hairlines, one accent: indigo `#4f46e5` (light), `#8286fa` (dark).
- Cyan means one thing only: a system is live or running. Amber means a person is needed.
- `--c1` to `--c5` follow the five bars of the mark, top to bottom. Use them for the five system layers and for data, not decoration.
- Type: Instrument Sans, weight 500 for headings. JetBrains Mono only for run logs.
- Radii: 8px controls, 12px windows and photos. No pills, no gradients, no scroll reveals.
- Motion: the live process in the hero, and the layer stack on scroll. Nothing else moves unless the visitor acts. Both stop under reduced motion.

## Still to place
Loading state and client portal screens (future phases): `icon-color-dark-bg` and `stacked-*` are intended for those.
