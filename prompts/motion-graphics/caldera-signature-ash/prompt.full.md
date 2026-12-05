## Concept

Ashvault Studio is a fictional precision-architecture practice whose visual identity reduces to a single continuous stroke. The signature animation tells the story of that mark's formation: a calligraphic gesture born from human hand pressure, disciplined into geometric rigor, then softened into a tectonic curve that balances structure with warmth. The wordmark emerges only after the mark achieves its final form — identity follows gesture.

The genre is hero-kinetic: a full-bleed, autoplay motion piece designed for studio portfolio presentation. It is NOT a landing page, NOT a product demo, NOT a UI component. It occupies the viewport completely and functions as a brand calling card.

## Scene sheet

| Time | Phase | Description |
|------|-------|-------------|
| 0–1200ms | Calligraphic Draw | Stroke enters from left, dashoffset reveals variable-width path. Copper glow on leading edge. Hand-tremor jitter at ±1.2px, 6Hz. |
| 1200–2400ms | Geometric Sharpening | Control points snap to 4px grid. Peaks crystallize into angular caldera cross-section. Copper bleeds into thick segments (>10px width). Jitter reduces to ±0.6px. |
| 2400–3200ms | Curve Softening | Angular vertices interpolate toward smooth bezier curves. Valley widens into tectonic arc. Stroke normalizes to 6px. Jitter stops. Copper fades to warm off-white. |
| 3200–3800ms | Wordmark Reveal | ASHVAULT letters fade in sequentially (60ms stagger, 200ms duration each). Curve lifts 8px. Final composition holds. |

Total sequence: 3800ms. Replay on click at 1.3× speed. Hover interaction post-completion lifts curve and shifts wordmark to copper.

## Poster frame

At exactly 1500ms: the stroke has completed Phase 1. A bold angular zigzag sits centered on the #1A1A18 ground — roughly two-thirds of the way through forming the abstract caldera mark. The path is rendered in #E8E0D4 with a faint copper (#C75B2A) gaussian glow (stdDeviation 3px) along the trailing third. Canvas-grain noise overlay is active at ~0.05 opacity. The composition is asymmetrically weighted left-to-right, suggesting momentum about to resolve. No text is visible yet. This is the 1200×630 capture target.

## Palette

| Role | Hex | Usage |
|------|-----|-------|
| Background | #1A1A18 | Full-bleed ground, near-black with warm undertone |
| Ink / Primary | #E8E0D4 | Stroke fill, wordmark type, all primary elements |
| Accent | #C75B2A | Leading-edge glow, thick-segment bleed in Phase 2, hover-state wordmark |

No other colors. No gradients between hues. The palette evokes volcanic rock, weathered copper, and limestone dust — material honesty without literalism.

## Type

- **Display:** Charter Bold (fallback: Bitstream Charter, Georgia, serif). Used exclusively for "ASHVAULT" wordmark. Size: 72px in viewBox space (scales with viewport). Letter-spacing: +0.18em. All caps. Color: #E8E0D4.
- **Mono (if needed):** IBM Plex Mono (fallback: Courier New, monospace). Reserved for potential metadata overlay in extended implementations. Not used in base prototype.
- No thin weights. No italics. No decorative fonts. Charter's slab-serif bracket construction echoes architectural drafting lettering.

## Frame

Full-bleed hero. Single `<svg>` with `viewBox="0 0 1920 1080"` filling 100vw × 100vh. No scroll. No overflow. No additional DOM layers beyond the SVG and one noise-overlay pseudo-element. The composition is optically centered: the signature curve occupies the vertical center band (y: 400–680 in viewBox), with the wordmark baseline at y: 720. Margins are generous — minimum 200px clearance from any edge.

## Motion

| Motion | Technique | Timing | Purpose |
|--------|-----------|--------|----------|
| Stroke draw | stroke-dashoffset CSS transition | 0–1200ms linear | Reveals gesture progressively |
| Variable width | 3 layered paths with independent dashoffset timing | Staggered within draw phase | Simulates brush pressure |
| Leading glow | SVG feGaussianBlur on thin layer, opacity animated | Active 0–1200ms, fades out | Highlights kinetic energy |
| Micro-jitter | rAF loop injecting ±1.2px random offset on control points | Continuous until 3200ms, decaying | Evokes hand-on-paper tactility |
| Grid snap | JS cubic-bezier interpolation of point arrays | 1200–2400ms | Transitions organic to geometric |
| Curve softening | Reverse interpolation toward bezier smoothing | 2400–3200ms | Resolves tension between structure and warmth |
| Wordmark stagger | Per-letter opacity 0→1 with 60ms delay increments | 3200–3800ms | Sequential reveal mirrors letterpress discipline |
| Curve lift | transform translateY(-8px) ease-out | 3200–3600ms | Creates typographic breathing room |
| Grain ambient | Noise overlay opacity sine oscillation 0.03–0.07 | Continuous 3s cycle | Adds depth without distraction |

All motions serve the narrative arc: gesture → discipline → resolution → identity. None are decorative filler.

## Constraints

1. Single HTML file, self-contained. No external dependencies, CDN links, or framework imports.
2. Vanilla JS + CSS animations + inline SVG only. No GSAP, Framer Motion, Three.js, React, Vue.
3. Colors restricted to exactly three hex values: #1A1A18, #E8E0D4, #C75B2A.
4. No emoji, no iconography, no mascot, no photographic assets.
5. No navigation bars, CTA buttons, feature cards, or UI chrome of any kind.
6. No purple gradients, no multi-layer box-shadows, no glassmorphism, no neon glow effects.
7. Font stack must degrade gracefully: Charter → Bitstream Charter → Georgia → serif.
8. `prefers-reduced-motion: reduce` renders final static state immediately.
9. File size target: under 12KB (excluding whitespace/comments).
10. Autoplay on load — no user interaction required to begin. Click for replay only.
11. The SVG path must have 18–24 control points minimum to support both angular and smooth states convincingly.
12. Canvas grain must use SVG feTurbulence (inline filter), not a raster image or external asset.

## Acceptance criteria

- [ ] Opening the HTML file autoplays the full 3800ms sequence without user interaction.
- [ ] At 1500ms, a screenshot shows: centered angular zigzag stroke on #1A1A18, copper glow on trailing segment, no text visible.
- [ ] At 3800ms+, the final state shows: smooth caldera curve centered, "ASHVAULT" in Charter Bold below it, lifted 8px apart.
- [ ] Clicking after completion replays at 1.3× speed (total ~2923ms).
- [ ] Hovering the curve post-completion lifts it and shifts wordmark color to #C75B2A.
- [ ] Only three colors appear anywhere in the rendered output: #1A1A18, #E8E0D4, #C75B2A.
- [ ] No framework code, no external requests in network tab.
- [ ] With prefers-reduced-motion enabled, the final composed state renders instantly with no animation.
- [ ] The canvas grain is visibly present (not invisible at 0.03 opacity on most monitors — verify minimum 0.04 floor).
- [ ] Jitter is perceptible during Phase 1–2 but does not cause layout shift or flicker.
- [ ] The wordmark letters appear in strict left-to-right order with visible stagger spacing.
- [ ] File opens correctly in Chrome, Firefox, and Safari without console errors.
