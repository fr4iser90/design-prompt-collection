## Concept

Subway Glyph Run is a hero-kinetic type-tunnel for the fictional nightlife music label **Tunnel Vision Records (TVR)**. Track names exist as physical transit signage — rectangular boards with yellow borders and red underlines — flying through a CSS 3D perspective corridor toward the viewer. The metaphor is a subway train window: words rush past at speed, some clipping at edges, one arriving at readable focus. The aesthetic is utilitarian transit infrastructure: matte black, warning yellow, signal red. Zero neon-cyberpunk gloss. The piece autoplays to a poster frame in 2.5 seconds, then holds. Click cycles through additional track names.

The genre is type-tunnel: spatial typography passage where oversized words become architecture. The camera feel is cinematic — achieved entirely through CSS `perspective`, `translateZ`, `rotateY`, and `scale` transitions. One readable depth plane must always be present so any still frame communicates clearly.

## Scene Sheet

| Time | State |
|------|-------|
| 0.0s–0.4s | Black void. Thin white horizontal line (1px, #FFFFFF) appears at vertical center, expanding from 0 to 80vw width with cubic-bezier ease-in. Faint concentric SVG ellipses form at dead center (stroke #FFFFFF, opacity 0.06, radius growing). Establishes vanishing point and rail-track metaphor. |
| 0.4s–0.9s | Sign-board "DEEP CUT" rushes from translateZ(-1800px) to Z≈-100px. Overshoots scale to 1.4x, settles to 1.0x in 200ms (cubic-bezier(0.34, 1.56, 0.64, 1)). Simultaneously "NIGHT SIGNAL" board flies past left edge: rotateY(-75deg), translateX(-55vw), CSS filter blur(3px 0 0 0), half-clipped by viewport. Both boards have yellow border (#FFD600, 3px) and red underline (#FF3D00, 4px). |
| 0.9s–1.5s | Forward camera push: existing signs scale ×1.15 and drift laterally off-screen (train-movement illusion). New primary sign "RESONANCE" approaches from translateZ(-2200px) to -100px over 600ms ease-out. Settles at rotateY(-4deg) rotateX(1deg) for architectural tilt. Concentric rings opacity rises to 0.12. Scanline overlay (repeating-linear-gradient 2px, opacity 0.04) applied to Z < -800px layers. |
| 1.5s–2.5s | Stabilization phase. Three boards lock at distinct depths: RESONANCE (Z=-100px, sharp, large), DEEP CUT (Z=-600px, blur 0.5px, medium), NIGHT SIGNAL (Z=-1400px, blur 1px, small, scanline-overlaid). At 2.2s, TVR logotype stamps center-bottom: Acta Grotesk Regular, #FFD600, scale 1.8→1.0 snap in 80ms. Full poster hold from 2.5s onward. |

## Poster Frame

At exactly 1.5s (and held thereafter): Center of frame displays the word "RESONANCE" in Clarendon Condensed Heavy, approximately 14vw height, on a rectangular board with 3px solid #FFD600 border and 4px #FF3D00 underline. The board is rotated -4deg on Y-axis and 1deg on X-axis, creating a slight architectural lean. Top edge carries a subtle warm glow (box-shadow 0 -2px 12px rgba(255,214,0,0.15)) simulating overhead fluorescent lighting. Flanking left and right at extreme angles are two smaller, blurred sign-boards ("DEEP CUT" mid-ground, "NIGHT SIGNAL" background) establishing depth corridor. Dead-center vanishing point visible behind the main word with faint concentric ring pattern. Entire background is matte #0A0A0A. No other UI elements, no navigation, no decorative particles.

## Palette

| Role | Hex | Usage |
|------|-----|-------|
| Background / ground | #0A0A0A | Stage, sign-board fill, everything default |
| Accent primary | #FFD600 | Sign borders, TVR logotype, top-edge glow |
| Accent secondary | #FF3D00 | Underline bars beneath track names |
| Highlight | #FFFFFF | Rail guide-line, concentric rings, scanline base |

No other colors permitted. No purple, no blue, no gradients between hues.

## Type

- **Display**: Clarendon Condensed Heavy — all track-name words, uppercase, letter-spacing 0.04em, sizes 8vw–18vw by depth layer
- **Body/Meta**: Acta Grotesk Regular — TVR logotype, track numbers, any secondary labels
- Load both via Google Fonts CDN (`fonts.googleapis.com/css2?family=Clarendon+Condensed:wght@800&family=Acta+Grotesk:wght@400`)
- Fallback stack must NOT include Inter, Roboto, Arial, Helvetica, or system-ui. Use generic `serif` for Clarendon fallback and `sans-serif` for Acta Grotesk fallback only.

## Frame

Full-bleed hero, 100vw × 100vh viewport. Content designed for 1200×630 capture (shots pipeline). No scrollbar. No padding around edges — signs may clip at viewport boundaries intentionally. `overflow: hidden` on body.

## Motion

- **Entrance**: Sign-boards arrive via translateZ animation from deep negative Z values. Rotation from ±75–90deg Y-axis unwinds as they approach focal plane. Scale overshoots to 1.4x then settles (cubic-bezier bounce). Motion-blur simulated with directional CSS filter blur on fast-moving edge boards.
- **Ambient**: Concentric SVG ellipses at vanishing point pulse opacity between 0.06 and 0.12 over 3s cycle. Scanline overlay (repeating-linear-gradient, 2px alternating transparent/#FFFFFF at 0.04 opacity) applies to deep Z-layers only. Subtle flicker on scanline opacity (±0.01 random per frame) simulates CRT instability.
- **Interaction**: Click triggers current focal sign to rush forward (scale 3x, opacity→0, 300ms ease-in), then next track name enters from translateZ(-2000px) over 500ms ease-out. TVR logo re-stamps with 80ms snap on each transition. Track cycle: RESONANCE → NIGHT SIGNAL → DEEP CUT → LOOP FOREVER → STATIC BLOOM → repeat.
- **Reduced motion**: `prefers-reduced-motion: reduce` → all animations disabled, final poster state shown immediately, no scanline pulse.

## Constraints

- Single HTML file with inline `<style>` and `<script>`. No external JS libraries, no npm packages, no build step.
- Only external resource allowed: Google Fonts CDN link for Clarendon Condensed and Acta Grotesk.
- Pure CSS 3D transforms (`perspective`, `transform-style: preserve-3d`, `translateZ`, `rotateY`, `rotateX`, `scale`) + SVG for rings + requestAnimationFrame for scanline flicker.
- No canvas2d, no WebGL, no Three.js, no GSAP, no anime.js.
- Colors strictly limited to #0A0A0A, #FFD600, #FF3D00, #FFFFFF. No other hex values, no rgba with hue shifts beyond these.
- No navigation bars, no CTA buttons, no feature cards, no hamburger menus, no footer links.
- No particle systems, no glassmorphism, no neon glow, no purple/blue gradients.
- Font fallback must never resolve to Inter, Roboto, Arial, Helvetica, or system-ui.
- Autoplay must reach poster-readable state within 2.5s without user interaction.
- `overflow: hidden` on html and body. No scroll required.

## Acceptance Criteria

- [ ] File opens in Chrome/Firefox/Safari and autoplays to stable poster state within 2.5s
- [ ] At 1.5s mark, screenshot shows "RESONANCE" clearly readable on a yellow-bordered sign-board with -4deg perspective tilt
- [ ] Two additional track names visible at different depths with progressive blur
- [ ] Vanishing point with concentric rings visible at dead center
- [ ] TVR logotype visible in Acta Grotesk at center-bottom after 2.2s
- [ ] Clicking advances to next track name with forward-rush animation
- [ ] All five track names cycle correctly on repeated clicks
- [ ] Color audit: only #0A0A0A, #FFD600, #FF3D00, #FFFFFF present (plus their alpha variants)
- [ ] Computed font-family on track names resolves to Clarendon Condensed (not a fallback sans-serif)
- [ ] `prefers-reduced-motion: reduce` shows static poster immediately with no animation
- [ ] No external JS frameworks detected in network tab (Google Fonts CSS only)
- [ ] Page has no scrollbar, no overflow, fills viewport edge-to-edge
- [ ] Still frame at 1200×630 crop is compositionally balanced and readable as a poster
