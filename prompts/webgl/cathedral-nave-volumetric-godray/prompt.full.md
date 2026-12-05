## Concept

A cathedral nave experienced purely through its atmosphere. The architecture provides structure — columns, vault ribs, clerestory apertures — but the visual protagonist is volumetric light: ray-marched godrays that carve golden shafts through dense fog, revealing the spatial depth of sacred interiors. The camera glides slowly along the central axis, inviting contemplation rather than exploration. This is an architectural study where light IS the building material.

The scene references Gothic nave typology: longitudinal plan, elevated clerestory, triforium gallery suggested by column rhythm. But it abstracts to pure geometry — no ornament, no figurative detail — so the volumetric computation remains tractable and the viewer's attention stays on atmospheric depth.

## Palette

- **#1A1510** (bg / stone): near-black warm brown representing unlit stone mass. Used for document background, all MeshStandardMaterial surfaces, ambient light color.
- **#E8DFD0** (ink / dust): pale bone-white for typography, dust mote particles, and UI text. Conveys chalk-dust and aged plaster.
- **#C9943E** (accent / light): warm amber-gold for directional light, volumetric scatter accumulation, and beam core color. Evokes late-afternoon sun through clear glass.

No other colors permitted. The entire chromatic range is these three values and their interpolations.

## Type

- **Display:** Cormorant Unicase (Google Fonts), weight 700. Used for the title "NAVE LIGHT" only. Size clamp(2rem, 5vw, 4.5rem). Color #E8DFD0. Positioned absolute top-left, margin 8vh 6vw.
- **Body:** Sora (Google Fonts), weight 300. Used for subtitle and any secondary label. Size 0.9rem, letter-spacing 0.12em. Color #E8DFD0 at 70% opacity.
- No other typefaces. No system fonts visible.

## Layout

Full-viewport canvas (position: fixed, inset: 0, z-index: 0). Typography overlaid at z-index: 1 with pointer-events: none. No scrollbar (overflow: hidden on html/body). No navigation, no footer, no UI chrome beyond the two text elements. The canvas edge-to-edge bleed is mandatory — the architecture fills the screen completely.

On mobile (<768px width): title reduces to clamp(1.4rem, 4vw, 2.2rem), subtitle hides entirely. Touch-drag vertically replaces scroll wheel for camera advancement.

## Motion

1. **Entrance (load → 3s):** Camera begins at z=-18. Over 2.4 seconds, camera dollies forward to z=-14 at constant velocity (ease-out curve). Simultaneously, title fades from opacity 0→1 over 2.4s. Fog density in shader ramps from 0→full over first 1.8s to create emergence effect.

2. **Ambient (continuous):** Dust motes apply per-frame Brownian displacement via simplex noise (frequency 0.3Hz, amplitude 0.02 units). Mote opacity pulses sinusoidally (period ~7.8s, amplitude ±0.15). Camera applies micro-sway: rotation.y = sin(time * 0.15) * 0.0087 radians (±0.5°). These three ambient loops run independently and never synchronize, creating organic unpredictability.

3. **Interaction (scroll/drag):** Wheel delta maps linearly to camera.position.z change at 0.008 units/pixel. Clamped to range [-18, 18]. As camera passes beneath each window pair, the corresponding beam volume shifts relative to viewer, creating sweeping shadow bands on the floor naturally through the ray-march occlusion calculation. No easing on scroll — direct 1:1 mapping for responsiveness. After scrolling past z=-10, typography opacity lerps to 0.3 over 1.2s.

## Constraints

- Single HTML file. External dependencies limited to: Three.js via CDN (ES module import), Google Fonts CSS link for Cormorant Unicase and Sora.
- No external textures, models, HDRIs, or image assets whatsoever.
- Ray march steps: maximum 64 iterations per fragment. Must maintain ≥45fps at 1440×900 on Apple M1 integrated GPU.
- No bloom, no lens flare, no screen-space reflections, no SSR. The volumetric scatter pass is the ONLY post-process.
- No OrbitControls. No free-fly. Camera constrained to Z-axis translation + fixed Y + micro-sway rotation only.
- Particle count: exactly 2000. No more, no fewer. Particles exist ONLY inside beam cone volumes.
- Document background: #1A1510. Canvas background: transparent (shows scene clear color #1A1510).
- Total custom JS (excluding Three.js library code) must be under 12KB minified.
- No emoji, no icons, no SVG decorations, no pill-shaped UI elements.

## Acceptance criteria

- [ ] Scene loads and displays a recognizable nave interior with two rows of columns receding in perspective.
- [ ] At least 3 distinct volumetric light shafts are visible simultaneously, originating from clerestory window positions.
- [ ] Light shafts show visible dust motes concentrated within beam volumes (not scattered uniformly).
- [ ] Scrolling vertically moves camera along Z-axis; beams shift position relative to viewer confirming parallax.
- [ ] Camera does NOT orbit, rotate freely, or respond to horizontal mouse movement.
- [ ] Typography renders in Cormorant Unicase (display) and Sora (body) — verifiable via DevTools computed font-family.
- [ ] Only three hex colors appear in the rendered output: #1A1510, #E8DFD0, #C9943E (plus interpolations between them).
- [ ] No bloom/glow artifacts outside the volumetric scatter pass.
- [ ] Performance: ≥45fps sustained during continuous scroll on a mid-range laptop (test via Chrome performance monitor).
- [ ] Single HTML file runs without build step — open directly in browser and scene initializes within 3 seconds.
- [ ] No scrollbar appears; page does not overflow.
