## Concept

A cinematic type-tunnel for **Stratum Type Foundry** — a fictional foundry specializing in high-contrast display serifs. The piece treats typography as architecture: words are literal structural elements occupying different depths in a CSS 3D perspective corridor. The camera thrusts through the first word as it fractures into ceiling/floor slabs, reveals a depth-sorted lexicon of typographic terms floating at varying Z-distances, then collapses everything into a centered lockup. The metaphor is walking through a cathedral built from letterforms — each word is a lintel, a column, a floor tile at a specific distance from your eye.

This is NOT a layered parallax illusion. Genuine CSS perspective (`perspective: 1200px`, `preserve-3d`) means translateZ values produce real foreshortening, natural scale reduction, and compounding depth cues. The blur-per-distance technique reinforces atmospheric perspective without any post-processing.

## Scene sheet

| Time | Event | Visual state |
|------|-------|-------------|
| 0.0s | Black void. "STRATUM" appears at Z=-2000px, tiny, blurred 8px | Single word barely visible deep in space |
| 0.0–0.6s | STRATUM rushes toward camera (ease-out expo) | Word grows massive, fills 60% viewport width at Z=-200px, sharpening |
| 0.4s | STRATUM splits into 7 letter spans | Letter-spacing expands; gap between letters becomes architectural negative space |
| 0.5s | Letters rotateX(±90°) into ceiling/floor slabs | S, T, R rise upward; A, T, U, M drop downward — forming a corridor opening |
| 0.6–1.2s | Five more word-planes fly in from Z=-2000px, staggered 120ms | FORM arrives at Z=0 (sharp, massive, lime accent); FUNCTION at Z=-600 (blur 3px); SPACE at Z=-1400 (blur 7px, tiny); KERNING at Z=-900; WEIGHT at Z=-1100 |
| 0.8s | Background overlay fades #0D0D0F → #1A1714 | Subtle warmth enters the void |
| 1.2–1.8s | Perspective-origin shifts 50%→48%; KERNING and WEIGHT rotateY to face camera | Lateral camera move; lintels align perpendicular to view |
| 1.4s | KERNING translateY(-25vh), WEIGHT translateY(+25vh) | Top/bottom framing established |
| 1.8–2.2s | All planes converge to center, translateZ→+100, fade out | Dramatic implosion toward viewer |
| 2.2s | Lockup fades in: "STRATUM" centered + lime rule + "TYPE FOUNDRY" mono | Final held state — poster frame |
| 2.2s+ | Ambient Z-drift begins (12px/s) | Slow breathing; mouse-X tilts perspective ±8deg |

## Poster frame

At exactly 1.5s (mid-phase-3): the viewport shows a deep corridor. Foreground: "FORM" at Z=0, rendered at ~18vw in Ogg Bold Italic, perfectly sharp, with a #C8FF4D highlight on its serif terminals. Mid-ground: "FUNCTION" at Z=-600px, slightly smaller (~9vw), carrying a 3px gaussian blur, color #F5F0E8 at 85% opacity. Far background: "SPACE" at Z=-1400px, tiny (~4vw), heavily blurred (7px), barely legible against the warm-dark #1A1714 void. The split letters of "STRATUM" form faint horizontal bands at the very top and bottom edges of the viewport. Composition reads as a three-layer depth stack with clear foreground/mid/background separation. Small Söhne Mono labels ("02 — FORM", "03 — FUNCTION", "04 — SPACE") float adjacent to each word plane at 10px size, providing foundry-catalogue context.

Capture dimensions: 1200×630px.

## Palette

- **#0D0D0F** — Primary background. Near-black with the faintest cool cast. Establishes infinite depth.
- **#1A1714** — Secondary background (phase 2 onward). Warm dark brown-gray. Introduces atmospheric warmth without breaking the void illusion.
- **#F5F0E8** — Primary ink. Warm off-white for all typographic content. Not pure white — reduces eye strain and feels printed.
- **#C8FF4D** — Accent. Acid lime-green. Used ONLY on: (1) serif-terminal highlights on "FORM", (2) the horizontal rule in the final lockup, (3) the perspective-origin indicator dot if visible. Never on body text. Maximum 5% of visible surface area at any frame.

No other colors. No gradients between palette entries except the background transition overlay.

## Type

- **Display:** Ogg Bold Italic. Loaded via @font-face with `font-display: swap`. Fallback stack: `Georgia, 'Times New Roman', serif` styled bold italic. Key metric: x-height should be generous (~0.52em) for maximum visual impact at large sizes. If Ogg unavailable, apply `font-stretch: 105%` on fallback to approximate the width.
- **Mono/Label:** Söhne Mono (or fallback `'SF Mono', 'Fira Code', 'Cascadia Code', monospace`). Weight 300. Size fixed at 10–11px regardless of zoom. Used exclusively for numerical annotations beside each word plane.
- **Lockup sub-line:** "TYPE FOUNDRY" in Söhne Mono, weight 400, letter-spacing 0.3em, size 14px, color #F5F0E8 at 60% opacity.

## Frame

Full-bleed 100vw × 100vh. No borders, no padding, no scrollbar. The CSS perspective container is the `<body>` itself. Stage div inherits full dimensions. All word-planes are absolutely positioned within the stage using `top: 50%; left: 50%; transform: translate(-50%, -50%) translateZ(var(--z))`. No viewport units exceed 100vw in width for any single element (prevent horizontal overflow). Minimum supported viewport: 800×500px.

## Motion

All entrance animations use `cubic-bezier(0.16, 1, 0.3, 1)` (aggressive ease-out, mimics physical deceleration). Duration per plane: 600ms travel + 120ms stagger offset. Letter-split rotation uses `cubic-bezier(0.33, 0, 0.2, 1)` for a slight overshoot-settle feel. Collapse phase uses `cubic-bezier(0.5, 0, 0.75, 0)` (ease-in, accelerating toward camera).

Ambient drift: implemented in rAF, updates a CSS custom property `--drift-z` incremented by `deltaTime * 0.012` (12px/s). Applied as additional translateZ on the stage. Modular wrap at 2000px range.

Mouse interaction: `mousemove` listener maps `e.clientX / window.innerWidth` to a value 0–1, interpolated to `perspective-origin-x` range 42%–58%. Uses `will-change: perspective-origin` on the container. Throttled to rAF.

## Constraints

- Single `.html` file. Inline `<style>` and `<script>`. Zero external dependencies beyond Google Fonts link tag (optional — can embed base64 woff2 subsets if preferred).
- No JavaScript animation libraries (no GSAP, Anime.js, Framer Motion, Three.js, etc.).
- No `<canvas>`, no WebGL, no SVG filters for blur (use CSS `filter: blur()` only).
- No scroll events required for the core sequence (autoplay). Scroll is optional enhancement.
- DOM nodes ≤ 120 total (including html, head, body, meta tags).
- No emoji, no icons, no images, no raster assets.
- No navigation, no CTAs, no forms, no social links.
- No purple (#anything purple/violet), no gradient meshes, no glassmorphism, no neumorphism.
- Accessibility: `aria-hidden="true"` on decorative animated elements; provide a visually-hidden `<h1>` with "Stratum Type Foundry" for screen readers.
- Performance: maintain 60fps on a 2020-era laptop. Avoid layout thrashing — all animations use transform/opacity/filter only.

## Acceptance criteria

- [ ] File opens in Chrome/Firefox/Safari without console errors or warnings.
- [ ] Autoplay sequence runs 0–2.2s without user interaction, reaching the held lockup.
- [ ] At t=1.5s, screenshot shows three distinct depth layers (sharp foreground, medium blur mid, heavy blur far) — verifiable by pixel inspection.
- [ ] "FORM" displays with #C8FF4D accent visible on terminal areas; no other element uses this color during phase 3.
- [ ] Background visibly shifts from #0D0D0F to #1A1714 between 0.4s and 1.2s.
- [ ] After hold (t>2.5s), moving mouse left/right changes perspective-origin (visible as slight parallax shift in word positions).
- [ ] With `prefers-reduced-motion: reduce` enabled, page immediately shows static lockup with no animation.
- [ ] No external JS files loaded. Network tab shows only font requests (if any) and the single HTML document.
- [ ] Total DOM element count inspectable via DevTools is ≤ 120.
- [ ] Viewport at 1200×630px shows no horizontal scrollbar and all text is fully contained.
- [ ] Fonts resolve: if Ogg Bold Italic loads, display text is clearly a high-contrast italic serif; if fallback triggers, text remains bold italic serif — never sans-serif default.
- [ ] Lockup at rest reads "STRATUM" above a thin lime line above "TYPE FOUNDRY" — centered both axes.
