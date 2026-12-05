## Concept

A real-time volumetric raymarcher rendering a thermal inversion episode over a procedural brutalist city. The inversion layer — a meteorological phenomenon where warm air traps pollutants close to the ground — becomes the spatial and visual threshold. Above it: clarity. Below it: opacity, density, urban canyon. The viewer's cursor altitude controls their position relative to this boundary, making atmospheric physics directly navigable. This is environmental science rendered as spatial experience, not decoration.

The city geometry is intentionally austere — SDF boxes representing housing blocks, office towers, and concrete infrastructure. No detail modeling. The architecture exists to give the fog something to interact with: vertical surfaces catch scattered light, gaps between buildings create channel effects, rooftops break through the inversion ceiling at different altitudes.

## Palette

- **#2C2C34** (charcoal-slate): Background, deep shadow within smog, building base color, ground plane. The dominant "weight" of the scene.
- **#B8AFA6** (warm grey): Lit smog volume, building highlights where sun catches, UI text color. Represents particulate matter catching light.
- **#D45A3A** (burnt orange-red): Accent only — used for the UI separator line and optionally as a very faint warm bias in the light scattering term near the sun direction. Never dominates the scene. Represents the anthropogenic heat source driving the inversion.

No other colors permitted. The scene is deliberately restricted to pollution-tone neutrals with one hot accent.

## Type

- **Display:** Redaction Display (Google Fonts) — condensed, geometric, slightly industrial. Used ONLY for the title "INVERSION LAYER". Size: approximately 14-18px equivalent. Weight: regular. Tracking: slightly expanded (+0.05em).
- **Body/Data:** Fira Sans Condensed (Google Fonts) — used for the altitude readout. Size: 12-14px. Color: #B8AFA6. Shows current camera altitude in virtual meters, updating in real-time.
- Fallback fonts: 'Space Mono' for display, 'Barlow Condensed' for body. Both available on Google Fonts.

## Layout

Full-viewport canvas with no margins, no borders, no scroll. The WebGL canvas IS the page. UI overlay is absolutely positioned in the top-left corner with generous padding (2rem from edges). Nothing else on screen. No navigation, no footer, no sidebar. The entire viewport belongs to the raymarched scene.

On mobile: the layout is identical. Touch Y replaces mouse Y for altitude control. Consider reducing raymarch steps to 48 on devices with devicePixelRatio > 2 to maintain framerate.

## Motion

**Entrance (first 4 seconds):** Camera begins at maximum altitude (above inversion layer). View shows undulating surface of the smog deck from above — like flying over a polluted sea of grey-brown clouds. Slow automatic descent begins immediately. Subtle lateral drift (±0.5 units sinusoidal, period 8s) gives organic camera feel. Volume density increases as camera approaches the layer.

**Ambient (continuous):** The inversion boundary undulates continuously via animated 3D Perlin noise. Noise scrolls slowly upward (simulating thermal turbulence) at approximately 0.1 units/second vertical drift. Octave frequencies: base 0.02, second octave 0.06, third octave 0.15. Amplitude decreases with each octave. This creates large billowing forms with smaller turbulent details at the boundary.

**Interaction (mouse/touch Y → altitude):** Mapping is linear across viewport height. Transition between states is continuous — there is no discrete "trigger point." As camera descends through the layer, individual rays encounter varying density based on their path through the noise field. This creates natural fragmentation: some sight-lines clear before others, revealing buildings partially then fully. Easing: apply exponential ease-out to the raw mouse-to-altitude mapping (multiply delta by 0.92 per frame) to prevent jitter.

**God-ray emergence:** As camera passes through the boundary layer, directional light grazing through noise gaps produces visible volumetric shafts. These emerge naturally from the raymarching integration — do NOT fake them with a separate pass or sprite overlay.

## Constraints

- Raw WebGL2 only. No Three.js, no regl, no Babylon, no library imports except Google Fonts CSS.
- Single HTML file. All shaders inline as template strings.
- Maximum 64 raymarch steps with adaptive step sizing (larger steps in empty space, smaller near boundaries).
- No post-processing chain. Optional: single-pass FXAA if aliasing is severe on building edges.
- No particle systems. All atmosphere is volumetric via raymarching.
- No bloom, no chromatic aberration, no film grain overlays.
- Buildings are SDF primitives only — boxes, maybe cylinders for columns. No mesh geometry.
- Must render correctly on first frame (no loading state needed).
- Canvas must resize responsively to viewport with no distortion.
- requestAnimationFrame loop with delta-time normalization for consistent speed across refresh rates.

## Acceptance criteria

- [ ] Scene loads with camera above inversion layer — initial view is predominantly opaque grey-brown volume with subtle surface undulation visible
- [ ] Moving mouse from top to bottom of viewport smoothly transitions camera from above-layer to street-level
- [ ] At street level, at least 5 distinct building forms are visible with clear edges and directional lighting
- [ ] Inversion boundary shows visible noise-driven displacement — not a flat horizontal plane
- [ ] Boundary region shows increased luminosity (god-ray effect) where light penetrates gaps
- [ ] Altitude readout updates numerically as camera moves
- [ ] No external asset requests beyond Google Fonts
- [ ] Runs at ≥30fps on a machine with integrated graphics (Intel UHD 620 or equivalent)
- [ ] Zero console errors on Chrome, Firefox, and Safari (WebGL2)
- [ ] Canvas fills 100% of viewport with no scrollbars or overflow
