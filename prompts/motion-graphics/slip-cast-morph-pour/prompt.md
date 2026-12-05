# Slip Cast Morph — Hero-Kinetic Scroll Story

## Concept

A full-bleed single-page motion piece for fictional brand **Tenchō Ceramics Lab**. The page tells the story of slip casting through four scroll-driven phases rendered entirely in SVG path morphs and CSS transitions — no WebGL, no external JS frameworks. The material logic is grounded: thick liquid clay (slip) pours into a plaster mold, drains to leave a hollow shell, gets trimmed at the rim, then reveals the bisque-fired finished form. Every visual element carries ceramic-material honesty — grain textures, translucency shifts, kiln-warm color changes.

## Scene Sheet

**Phase 1 — Pour (scroll 0–0.25):**
A viscous ribbon of slip enters from the top edge. The path is a tall, narrow bezier that widens as it meets the bottom third of the viewport. Using `requestAnimationFrame`, interpolate between two SVG `<path>` states: a thin stream (start) and a spreading pool (end). The pool spreads laterally along the bottom edge with eased deceleration. A faint plaster-mold outline (stroke-only, #2C2118 at 12% opacity) sits beneath the translucent slip layer. The slip fill is #E8E0D4 with a subtle noise filter overlay (SVG `<feTurbulence>` at baseFrequency 0.65) to suggest wet-clay texture.

**Phase 2 — Drain (scroll 0.25–0.50):**
The pool level drops. An inner SVG path shrinks vertically, revealing the negative space inside the mold — the hollow cavity where the clay wall will remain. The outer contour stays fixed; only the inner cutout animates. A grain-texture overlay (repeating SVG pattern of fine dots at 1px radius, #2C2118 at 8% opacity) intensifies from 0% to 60% opacity during this phase, suggesting the slip tightening as it bonds to the plaster.

**Phase 3 — Trim (scroll 0.75–0.50 → 0.75):**
A clip-path rectangle animates upward along the rim line, slicing excess clay. The rough organic edge above the cut snaps to a clean geometric profile using a CSS `clip-path: inset()` transition with a sharp ease-out. A thin oxide-red accent line (#B8573A, 2px stroke) flashes horizontally at the trim line for 200ms — the only moment this accent color appears.

**Phase 4 — Reveal (scroll 0.75–1.0):**
The form completes its transformation. Fill color shifts from cool bone (#E8E0D4) to warm kiln-tone (#D4A574 at 40% blend). Surface simplifies: all internal paths merge into a single closed silhouette with a kiln-grain fill (fine stipple pattern). The TENCHŌ lockup settles to dead center in Cormorant Unicase, letter-spacing expanding from -0.02em to 0.08em over 400ms.

## Poster Frame @ ~1.5s

Autoplay runs Phase 1 entrance for 1.5 seconds without scroll. At capture time: a thick slip ribbon mid-pour fills the lower third of the viewport against raw bone-white #E8E0D4 background. The ribbon is approximately 80px wide at its narrowest point, widening to 300px where it meets the pooling surface. The TENCHŌ wordmark in Cormorant Unicase at 12vw sits upper-right quadrant, partially masked by the falling stream — the leftmost letter "T" is occluded by the slip path. No other UI elements visible. This frame must read as a complete composition suitable for 1200×630 social capture.

## Palette

- **#E8E0D4** (bone-white): primary background, slip body fill
- **#2C2118** (dark earth): ink, text, mold outlines, grain overlays
- **#B8573A** (oxide red): accent — used ONLY at the trim-line flash moment

No gradients between these values except the Phase 4 kiln-warm shift which blends toward #D4A574 at reduced opacity.

## Type

- **Display:** Cormorant Unicase (Google Fonts) — used for TENCHŌ wordmark and phase labels
- **Body:** Freight Text Pro — used for any supporting micro-copy (phase indicators, if present)
- Wordmark sizing: 12vw minimum, tracking animates per phase
- All type rendered as HTML text overlaid on SVG, not as SVG `<text>` elements

## Frame

Full-bleed hero. `width: 100vw; height: 100vh` per scroll section. Total scroll height: 4× viewport (4 phases across 4 screen-heights). No navigation, no CTA buttons, no footer chrome. The page IS the animation.

## Motion

- **Entrance (autoplay):** Slip ribbon descends via rAF path interpolation over 1.5s. Cubic-bezier easing: `cubic-bezier(0.22, 0.61, 0.36, 1)` — fast start, gentle settle.
- **Ambient:** Pooled slip surface has continuous sinusoidal vertex displacement — 0.8px amplitude, 2.4s period, applied to 6 control points along the pool's top edge. Runs independently of scroll.
- **Interaction (scroll):** Each phase boundary triggers a discrete SVG path keyframe blend. Transitions use `ease-in-out` over 600ms. No spring physics — material weight comes from slow easing, not bounce.
- **Reduced motion:** All animations resolve instantly to their final state. Static title card shows completed form + centered TENCHŌ lockup.

## Constraints

- Single HTML file. Inline CSS. Inline SVG. Vanilla JS with rAF only — no GSAP, no Three.js, no React.
- SVG paths must be hand-authored or procedurally generated in-script — no imported assets.
- Grain/noise via SVG filters (`<feTurbulence>`) or inline repeating patterns — no raster images.
- Oxide-red #B8573A appears exactly once (trim flash). If visible elsewhere, reject.
- Font loaded via Google Fonts link tag only.
- No purple, no glow effects, no drop-shadows, no border-radius on structural elements.
- Page must function without scroll for first 1.5s (autoplay to poster frame).
- Space bar or click anywhere replays the entrance animation from t=0.

## Acceptance Criteria

1. At 1.5s autoplay: slip ribbon visible mid-pour, TENCHŌ partially masked, bone-white background — matches poster frame description.
2. Scrolling through 4 viewports triggers all four phases in sequence with distinct visual states.
3. Oxide-red #B8573A appears only during the trim phase flash — verify with color sampling.
4. Ambient wobble runs continuously on pool surface regardless of scroll position.
5. Reduced-motion media query produces static final-state composition with readable TENCHŌ lockup.
6. Zero external JS dependencies — inspect network tab confirms only font requests.
7. No spinning pottery wheel imagery, no cream+terracotta rustic styling, no particle effects.
8. SVG path morphs are smooth — no visible polygonal jumps between keyframes.
9. Click/space replays entrance; scroll does not reset to top.
10. Mid-hold at any phase boundary reads as a deliberate still composition (poster-readable).
