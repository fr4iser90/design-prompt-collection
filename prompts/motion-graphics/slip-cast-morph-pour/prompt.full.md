# Slip Cast Morph — Hero-Kinetic Scroll Story

## Concept

A full-bleed single-page motion piece for fictional brand **Tenchō Ceramics Lab** — a studio exploring the material poetry of Japanese ceramic traditions through contemporary web craft. The page narrates the slip-casting process: liquid clay poured into plaster, drained to form walls, trimmed at the rim, and revealed as a bisque-fired vessel. All visuals are SVG path morphs driven by scroll position and requestAnimationFrame. No WebGL, no canvas, no external frameworks. The aesthetic rejects rustic pottery clichés — instead, the palette is clinical bone-white and dark earth, with oxide-red appearing only at one precise moment. Material honesty governs every decision: grain textures simulate clay particle density, translucency shifts track moisture loss, and the final form carries kiln-warmth through a single color blend rather than decorative illustration.

The brand name TENCHŌ (天場 — "kiln field") appears as hero-level display type throughout, sized at 12vw minimum, positioned to interact with the pouring geometry rather than sitting passively in a header.

## Scene Sheet

**Phase 1 — Pour (scroll 0–0.25 / autoplay 0–1.5s):**

The opening state is empty bone-white #E8E0D4. On load, a viscous ribbon of slip descends from the top edge. The ribbon starts narrow (~40px) and widens as gravity pulls it into the lower viewport. Implementation: two SVG `<path>` elements define start-state (thin vertical bezier) and end-state (wide spreading pool). JavaScript interpolates between them using linear control-point lerp with cubic-bezier timing `cubic-bezier(0.22, 0.61, 0.36, 1)` — rapid initial acceleration that decelerates into the pool formation.

The pool spreads laterally along the bottom third. Its top edge is defined by 6 control points that receive ambient sinusoidal displacement (see Motion section). Beneath the translucent slip layer, a plaster-mold silhouette is visible: stroke-only path in #2C2118 at 12% opacity, 1.5px stroke-width. The slip fill uses #E8E0D4 with an SVG `<feTurbulence>` filter (baseFrequency 0.65, numOctaves 3) composited at 15% opacity to suggest wet-clay surface texture.

TENCHŌ wordmark sits upper-right at 12vw Cormorant Unicase. During pour, the leftmost character is partially occluded by the slip ribbon passing in front — achieved via z-index layering (wordmark behind slip path).

**Phase 2 — Drain (scroll 0.25–0.50):**

The pool level drops as drainage begins. The outer mold contour remains fixed; an inner cutout path animates downward, shrinking the remaining slip volume. This reveals the negative space — the hollow interior of the cast form. The inner path uses a rounded-rectangle bezier that contracts vertically from full pool height to approximately 30% of original height.

Simultaneously, a grain-texture overlay intensifies. This is implemented as an SVG `<pattern>` containing 1px-radius circles at #2C2118 opacity 8%, tiled across the slip area. Pattern opacity transitions from 0% to 60% over the phase duration, suggesting the slip tightening and bonding to the plaster mold wall. The visual effect: the slip surface becomes visibly more textured and less uniform as water absorbs away.

**Phase 3 — Trim (scroll 0.50–0.75):**

A trim tool action occurs at the rim. A CSS `clip-path: inset()` value animates from `inset(0 0 0 0)` to `inset(18% 0 0 0)` — the top 18% of the form clips away, representing excess clay being sliced flush with the mold edge. The transition uses `ease-out` over 400ms for a decisive, tool-like snap rather than a gradual fade.

At the exact moment the clip-path reaches its target, a horizontal line flashes: 2px stroke, #B8573A (oxide red), spanning the full width of the form. This line exists for exactly 200ms then fades to zero opacity. This is the sole appearance of the accent color in the entire piece. The rough organic edge above the trim line is replaced by the clean geometric clip boundary — the contrast between organic slip shape and precise cut communicates the craft intervention.

**Phase 4 — Reveal (scroll 0.75–1.0):**

The bisque-fired form is revealed. All internal detail paths merge into a single closed silhouette. The fill color transitions from cool bone #E8E0D4 to a warm kiln-tone — achieved by overlaying #D4A574 at 40% opacity via a second path layer that fades in. Surface texture simplifies: the turbulence filter reduces to baseFrequency 0.3 (coarser grain suggesting fired ceramic porosity).

The TENCHŌ lockup migrates from upper-right to dead center. Letter-spacing animates from -0.02em to 0.08em over 400ms with ease-in-out. The wordmark size increases slightly (from 12vw to 14vw) as it claims the central position. Below it, a single line of micro-copy in Freight Text Pro at 14px reads "ceramics lab · est. 2019" in #2C2118.

## Poster Frame

**Exact state at ~1.5s (autoplay, no scroll required):**

- Background: solid #E8E0D4 filling entire viewport
- Lower third: thick slip ribbon mid-pour, approximately 80px wide at narrowest point, widening to ~300px where it meets the spreading pool surface
- Pool surface: spans roughly 60% of viewport width, centered horizontally, with subtle wet-texture filter visible
- Plaster mold outline: faintly visible beneath slip at 12% opacity
- Upper-right quadrant: TENCHŌ in Cormorant Unicase at 12vw, #2C2118 color, leftmost "T" partially occluded by the descending slip ribbon
- No other elements: no nav, no buttons, no phase indicators, no scroll hints
- Composition reads as complete graphic suitable for 1200×630 OG image capture

## Palette

| Hex | Role | Usage |
|-----|------|-------|
| #E8E0D4 | Background / slip body | Primary canvas, slip fill, default surfaces |
| #2C2118 | Ink / structure | Text, mold outlines, grain overlays, strokes |
| #B8573A | Accent (single use) | Trim-line flash only — 200ms duration |
| #D4A574 | Kiln warmth (Phase 4) | Overlay blend on fired form, never standalone |

Strict rule: #B8573A must not appear outside the trim flash. Any persistent use = rejection.

## Type

- **Display:** Cormorant Unicase (weight 400, Google Fonts) — TENCHŌ wordmark, all large-scale type
- **Body:** Freight Text Pro (weight 400, licensed or fallback to Freight Text) — micro-copy only
- Wordmark: 12vw minimum, tracking animated per phase (-0.02em → 0.08em)
- Micro-copy: 14px, #2C2118, never exceeds 20 characters per line
- All type as HTML elements overlaid on SVG stage — not SVG `<text>` nodes
- Font loading: single `<link>` to Google Fonts CDN for Cormorant Unicase; Freight Text Pro via @font-face with system serif fallback

## Frame

- Full-bleed: `width: 100vw; min-height: 100vh` per phase section
- Total document height: 4× viewport height (4 phases × 100vh each)
- No navigation bar, no CTA, no footer, no sidebar
- No scrollbar styling needed — native scroll is acceptable
- Viewport meta tag set for responsive behavior
- SVG stage: `viewBox="0 0 1200 800"` with `preserveAspectRatio="xMidYMid slice"` for full coverage

## Motion

**Entrance (autoplay, 0–1.5s):**
Slip ribbon descends via rAF loop. Control points interpolated linearly between start/end path states. Timing function: `cubic-bezier(0.22, 0.61, 0.36, 1)` applied to the interpolation parameter `t` (0→1 over 1500ms). Fast initial velocity suggests gravity; deceleration suggests viscosity resistance.

**Ambient (continuous, independent of scroll):**
Sinusoidal displacement on 6 control points along the pool's top edge. Formula: `y_offset = 0.8 * sin(time * 2.618 + index * 1.047)` where 2.618 rad/s gives ~2.4s period and 1.047 rad phase offset between adjacent points creates a traveling wave effect. Amplitude capped at 0.8px — barely perceptible but adds life.

**Scroll-driven transitions (per phase boundary):**
Each phase transition blends between two SVG path keyframe states over 600ms with `ease-in-out`. Triggered when scroll crosses the 25%/50%/75% thresholds of total document height. Transition is interruptible — if user scrolls back, reverse blend occurs.

**Trim flash (Phase 3 trigger):**
Oxide-red line appears at clip-path completion. Implemented as a separate `<line>` element with opacity transition: 0→1 over 50ms, hold 100ms, 1→0 over 50ms. Total visibility: 200ms.

**Reduced motion:**
All animations resolve to final state instantly. Static composition shows completed bisque form with centered TENCHŌ lockup. Ambient wobble disabled. No autoplay — page loads in final state.

## Constraints

- **Single HTML file.** All CSS inline in `<style>`. All SVG inline in document body. All JS inline in `<script>`.
- **No external JS libraries.** Vanilla JavaScript only. rAF permitted. IntersectionObserver permitted. No GSAP, no Lottie, no Three.js, no React, no Vue.
- **No external assets.** No images, no fonts beyond Google Fonts link tags. SVG paths hand-authored or computed in-script.
- **Grain via SVG filters only.** `<feTurbulence>`, `<feTurbulence>` + `<feComposite>`, or inline `<pattern>` with primitive shapes. No base64 raster textures.
- **Color discipline.** Only #E8E0D4, #2C2118, #B8573A, #D4A574 permitted as fill/stroke values. Opacity variations allowed. No additional hues.
- **Accent restriction.** #B8573A appears exclusively during 200ms trim flash. Automated check: sample all visible pixels — if #B8573A detected outside Phase 3 window, fail.
- **Typography ban list.** No Inter, Roboto, Arial, Helvetica, system-ui, or sans-serif defaults for display type.
- **No decorative effects.** No box-shadow, no text-shadow, no border-radius on structural elements, no gradients between palette colors (except Phase 4 kiln overlay), no glow, no blur filters on text.
- **Autoplay requirement.** First 1.5s plays automatically without user interaction. Must reach poster-frame state.
- **Replay mechanism.** Space bar or click anywhere resets to t=0 and replays entrance. Does not reset scroll position.
- **Performance.** Target 60fps on mid-range laptop. SVG path complexity: max 24 control points per animated path. Avoid layout thrashing — animate transform/opacity/d attributes only.

## Acceptance Criteria

1. **Poster frame match:** At 1.5s after page load (no scroll), screenshot shows slip ribbon mid-pour in lower third, TENCHŌ upper-right partially masked, bone-white background. Compare against poster frame description.
2. **Four-phase scroll:** Scrolling through 4 viewport heights triggers visually distinct states for pour, drain, trim, and reveal phases in correct order.
3. **Accent isolation:** #B8573A pixel-sampled — appears only during trim phase flash (200ms window). Zero occurrences in Phase 1, 2, or 4.
4. **Ambient wobble:** Pool surface control points oscillate continuously at ~2.4s period, 0.8px max amplitude, regardless of scroll position or activity.
5. **Reduced motion compliance:** With `prefers-reduced-motion: reduce`, page displays static final composition with readable TENCHŌ centered. No animation loops run.
6. **Zero dependencies:** Network tab shows only Google Fonts requests. No JS library files loaded.
7. **Anti-cliche verification:** No pottery wheel imagery. No terracotta-dominant palette. No particle systems. No spinning/rotating objects. No cream+rustic styling.
8. **Path smoothness:** SVG morph transitions show no visible polygonal jumps — intermediate frames at 16ms intervals produce continuous curves.
9. **Replay functional:** Pressing space or clicking triggers entrance replay from t=0 without scrolling to top.
10. **Mid-hold readability:** Pausing at any 25% scroll boundary produces a composition that reads as intentional still design — balanced, legible, not mid-transition ugly.
