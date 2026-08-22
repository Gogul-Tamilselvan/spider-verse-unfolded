# Cinematic Spider-Man Landing Page

A single scroll-driven, dark cinematic movie page: massive typography, a masked hero character image layered mid-title, sticker collage, and GSAP ScrollTrigger choreography synced to Lenis smooth scrolling.

Note on stack: this project runs on React + TypeScript + Tailwind + TanStack Start (not Next.js). Everything requested — GSAP, ScrollTrigger, Lenis, transforms — works identically here. The page will live at `/`.

Note on imagery: no reference video or Spider-Man photography is attached, and licensed film stills can't be used. I'll generate original cinematic "masked web-hero" artwork (transparent-PNG hero cutout, cinematic city stills, gallery frames) so the composition matches the described layering without copyrighted assets.

## Sections

1. Loader — black #050505, wordmark + counting percentage, exits with a clip-path split reveal
2. Fixed minimal nav — hamburger left, pill search right, transparent then blurred/darkened on scroll
3. Hero (pinned) — giant SPIDER-MAN title, mask cutout overlapping the center letters, sticker collage, "HOVER" bubble, VIEW PREVIEWS thumbnails, editorial red-accented quote, LEARN MORE sweep button, hanging spider easter egg
4. 01 — THE STORY: oversized statement, line-by-line reveal
5. Cinematic full-width still with parallax + NEW YORK / 01 04 metadata
6. POWERS & ABILITIES — four editorial rows with clip-path title reveals
7. Horizontal WITH GREAT POWER marquee driven by scrub
8. Asymmetric gallery with clip-path/scale reveals and subtle hover overlay
9. LATEST — editorial news rows with hover zoom/arrow/underline
10. Final CTA + minimal footer

## Motion design

- Load timeline: background/atmosphere → per-character title rise (rotateX, 50ms stagger, power3.out) → mask emerges → stickers pop with overshoot (100ms stagger)
- Hero scrub: title drifts x, mask scales to 1.15 and lifts, sticker layers move at different speeds, background counter-moves — a camera push-in; exit fades/blurs/darkens the hero as the next section rises
- Ambient: drifting dot grid, faint grain, 20s spotlight sweep — barely perceptible
- Micro: mouse-tilt on the mask (±6°), sticker lift on hover, button light sweep, pendulum spider
- Custom cursor dot that expands to VIEW / HOVER on interactive targets (desktop only)

## Layering (hero z-order)

```text
background → atmosphere → TITLE → radial dark glow → mask image → stickers/foreground
```

## Responsive & accessibility

- Mobile gets its own stacked composition (title, mask, quote, CTA, previews), reduced sticker count, no tilt/cursor/parallax, no pinning
- `prefers-reduced-motion` drops parallax, tilt, drift, grain and swing to plain opacity/transform fades
- Semantic HTML, single H1, alt text, visible focus states, no horizontal overflow

## Technical

- Add `gsap` and `lenis`; register ScrollTrigger and drive it from Lenis' raf loop
- All animation confined to `transform`, `opacity`, `clip-path`, `filter: blur` on a few elements; no layout properties animated
- Dark palette + red accent as tokens in `src/styles.css` (`@theme inline`, oklch), display font (Anton) loaded via `<link>` in `__root.tsx`
- Components under `src/components/spiderman/*`, animation hooks in `src/hooks/`, all GSAP guarded to client-side effects for SSR safety
- Route-level `head()` with movie-specific title/description/OG tags
