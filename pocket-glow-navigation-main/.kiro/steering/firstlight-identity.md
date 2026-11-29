---
inclusion: always
---

# Firstlight identity

The product is being renamed from "Campus Career Connect" to "Firstlight" — a campus careers platform for students. Record this identity across all code, copy, and metadata.

## Mood
Warm, bright, confident. Editorial layout with generous whitespace and tight, large headlines.

## Palette

All colours use oklch. Never use hex or rgb in design tokens.

| Role | Light | Dark |
|---|---|---|
| Paper (background) | oklch(0.985 0.008 85) | oklch(0.17 0.012 60) |
| Ink (foreground) | oklch(0.2 0.02 60) | oklch(0.955 0.012 85) |
| Card | white, hairline border | warm charcoal, hairline border |
| Accent (primary) | oklch(0.62 0.21 32) vermilion | oklch(0.70 0.19 35) |
| Sun tint | oklch(0.95 0.06 95) soft yellow | oklch(0.30 0.055 90) |
| Peach band | oklch(0.96 0.02 65) | oklch(0.26 0.03 55) |
| Dark theme background | — | oklch(0.17 0.012 60) warm charcoal, never pure black |

Sun tint is used for highlighter marks and chips. Peach is used for tinted section bands.

## Typography

- **Headlines:** Inter Tight 600, tracking −0.03em.
- **Accent word:** Instrument Serif italic — one emphasized word per headline only.
- **Body:** Inter 400/500/600, 16px, line-height 1.6.
- **Load:** via `<link>` tags in `__root.tsx`. Never `@import` remote URLs in CSS.
- Poppins is removed entirely.

## Shape

- Card radius: 16px (1rem).
- Buttons and chips: pill (fully rounded).
- Borders: hairline (1px, low-opacity).
- Shadows: soft layered — two-layer box-shadow, no hard drop shadows.

## Signature move

Two floating "Sample" cards joined by an arrow, over a large original sunrise graphic made of concentric arcs and blocks in SVG or CSS. Take the composition from the reference — not its brand, logo, or imagery.

## Motion

- 200–300 ms ease-out fade-up on scroll.
- 2px hover lift on interactive cards.
- Fully off under `prefers-reduced-motion`.

## Voice

Plain, direct, student-first. Modest promises.

> "Tell us three things. Find your direction."

## Sample labeling

The reference shows figures like 89%, ROI, salaries, and an assigned mentor. Firstlight cannot show those as real. Every such card is labeled **"Sample"**, uses invented placeholders, and includes no photos of people.
