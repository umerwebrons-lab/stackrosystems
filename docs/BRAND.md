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

## Tokens (`src/app/globals.css`)
ink `#0a0b10`, mist `#f3f6fd`, slate `#4b5278`, cyan `#22d3ee` / deep `#06b6d4`, sky `#38bdf8`, indigo `#6366f1` / deep `#4f46e5`, violet `#8b7cf8`, purple `#a78bfa` / deep `#8b5cf6`.
Fonts (approximations of the kit's type): Space Grotesk (wordmark/headings), JetBrains Mono (tagline/labels). Confirm against original font files if the owner has them.

## Still to place
Loading state and client portal/auth screens (future phases) — `icon-color-dark-bg` and `stacked-*` are intended for those.
