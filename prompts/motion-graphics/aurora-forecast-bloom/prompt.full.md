## Concept

A broadcast-quality data narrative for the fictional SkyPulse Analytics brand. One metric — the planetary Kp index — drives the entire visual arc: a counter spins upward, crosses the storm threshold of Kp=5, and triggers a physically suggestive aurora oval expansion on an SVG stage. The piece loops seamlessly every 8 seconds. It reads as a professional lower-third or standalone title sequence, not a dashboard or interactive tool. The dramatic tension comes from the causal link between the rising number and the blooming aurora — when the counter hits 5, the sky opens.

## Beat sheet

| Time | Event |
|------|-------|
| 0.0s–0.4s | Dark void (#080C14). Thin horizontal axis line begins drawing left-to-right, 1px stroke #C8D8E8 at 60% opacity. |
| 0.4s–1.2s | Axis line completes. Label 'Kp INDEX' types in character-by-character (IBM Plex Mono 14px, #C8D8E8) with block cursor blinking at 530ms. Cursor vanishes after two blinks. |
| 1.2s–3.0s | Large Kp counter (Oxanium Bold 140px, centered above axis) spins 0→1→2→3→4→5→6→7. Tick intervals: 150ms×3, 100ms×2, 60ms×2. Each integer triggers ±2px Y-axis shake (80ms spring-back). At Kp=5, digit color transitions #C8D8E8→#2AE87E over 200ms. Counter settles on 5 (not 7 — the narrative stops at the meaningful threshold). |
| 3.0s–5.5s | Above the counter, SVG aurora oval animates: primary ellipse stroke-dashoffset reveals from hidden to full over 1.2s ease-out-cubic while scaling from 80×30px to 400×160px. Radial gradient fill fades in: center #2AE87E 30% opacity → edge #6B3FA0 20% opacity. Secondary inner ellipse (#6B3FA0, 0.8px stroke) follows with 200ms delay. Visual reads as auroral boundary expanding equatorward. |
| 5.5s–7.0s | HOLD / POSTER STATE. Oval pulses once (+3% scale, 400ms ease-in-out). Label updates to 'AURORA VISIBLE: 55°N' (IBM Plex Mono 12px, #2AE87E). Full composition is static-frame legible. Star field continues ambient drift. |
| 7.0s–8.0s | Loop reset: oval contracts to polar ring (600ms ease-in), fill fades to 0. Kp digits fade out (300ms), reset to 0. Axis line retracts right-to-left (400ms). 'AURORA VISIBLE' label fades out. Stage matches t=0 at t=8.0. |

## Poster frame

At 5.5s (and held until 7.0s): Dark navy field. Large '5' rendered in Oxanium Bold 140px, color #2AE87E, centered slightly below vertical midpoint. Above it, a luminous elliptical aurora oval at full bloom (~400×160px) with dual-tone radial gradient fill (#2AE87E core fading to #6B3FA0 edge). Below the number, the axis line runs horizontally with 'AURORA VISIBLE: 55°N' in small green mono text. Faint star dots scattered across the background. The frame reads clearly at thumbnail size — the green number and glowing oval are the focal hierarchy. Suitable for 1200×630 crop.

## Palette

- **#080C14** — Background / void (deep space navy-black)
- **#2AE87E** — Primary accent (active Kp digit, aurora stroke, alert label)
- **#6B3FA0** — Secondary accent (aurora outer gradient, inner ring)
- **#C8D8E8** — Neutral ink (axis line, pre-threshold digits, star field)
- **#0F1A2A** — Subtle surface tint (optional backing for label area)

No gradients except within the aurora oval fill. No box-shadows. No border-radius on any rectangular element.

## Type

- **Display:** Oxanium Bold (Google Fonts) — reserved exclusively for the Kp numeral at 140px. Geometric, technical feel appropriate for instrumentation.
- **Body/Labels:** IBM Plex Mono (Google Fonts) — used for 'Kp INDEX' label, 'AURORA VISIBLE: 55°N' status text. Sizes 12–14px. Uppercase. Letter-spacing: 0.05em.
- No other fonts permitted. No italic. No weight variations beyond what's specified.

## Frame

16:9 aspect ratio viewport. Full-bleed, no padding chrome. The composition is centered both axes with the aurora oval occupying the upper-center region and the Kp counter + axis in the lower-center third. Safe margins: 8% on all sides for text elements. The star field extends edge-to-edge including bleed areas.

## Motion

All motion driven by `requestAnimationFrame` with a deterministic modular clock (`performance.now() % 8000`). No CSS `@keyframes` for beat-critical animations (may use CSS transitions for simple color/state changes triggered by class toggles).

- **Screen shake:** translateY oscillation ±2px, applied to a wrapper `<div>`, resolved via spring interpolation over 80ms per hit.
- **Stroke-dashoffset:** Calculated from ellipse perimeter; animated via JS setting `strokeDashoffset` property each frame during the 3.0s–5.5s window.
- **Scale transforms:** Applied via `transform: scale()` on SVG group elements, interpolated with cubic ease-out.
- **Star drift:** Uniform translateX increment per frame (~0.3px/s equivalent), wrapping individual dots at viewport boundary.
- **Loop seamlessness:** Final state at 7.99s must visually match 0.01s — verify with frame comparison.

## Constraints

- Single HTML file. Inline `<style>` and `<script>`. No external dependencies beyond Google Fonts links.
- No Canvas API required — SVG + DOM manipulation is sufficient.
- No JavaScript frameworks (React, Vue, GSAP, Three.js, etc.).
- No particle systems beyond the ~120-dot star field.
- No emoji characters anywhere.
- No purple-glow SaaS gradient backgrounds.
- No rotating 3D globe.
- No multi-panel dashboard UI.
- No navigation bars, CTAs, or feature cards.
- No Inter, Roboto, Arial, or system-ui fonts.
- Respect `prefers-reduced-motion: reduce` — display poster frame statically, no loop.
- Replay trigger: Space key or click/tap restarts from 0.0s.

## Acceptance criteria

- [ ] Page loads and auto-plays the 8s loop without user interaction.
- [ ] At t≈0.4s the axis line is partially visible; at t=1.2s it is fully drawn.
- [ ] 'Kp INDEX' label types in with visible monospace cursor behavior.
- [ ] Kp counter shows accelerating tick intervals (visibly faster at higher values).
- [ ] Digit color is #C8D8E8 below Kp=5 and #2AE87E at and above Kp=5.
- [ ] Screen shake is perceptible but subtle (≤2px displacement, ≤80ms duration).
- [ ] Aurora oval is invisible before 3.0s and fully bloomed by 5.5s.
- [ ] Oval expansion uses stroke-dashoffset (not simple opacity fade).
- [ ] Dual-tone gradient fill is visible in the bloomed oval (green center, purple edge).
- [ ] At 5.5s the frame matches the poster description — screenshot is legible at 1200×630.
- [ ] 'AURORA VISIBLE: 55°N' label appears during hold phase.
- [ ] Loop resets seamlessly — no visual pop or flash at the 8.0s boundary.
- [ ] Only Oxanium and IBM Plex Mono fonts appear on screen.
- [ ] No purple-glow background gradient exists on the page.
- [ ] `prefers-reduced-motion` results in static poster frame display.
- [ ] Pressing Space or clicking restarts the animation from the beginning.
- [ ] No external JS library files are loaded.
