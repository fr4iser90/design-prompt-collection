## Concept

A real-time procedural aeolian landscape — a field of barchan and transverse dunes rendered on a continuous heightmap mesh in raw WebGL2. The hero is the terrain itself: its silhouette against a dark background, the sharp crescent geometry of barchan horns, the steep slip faces catching or refusing light depending on wind orientation. A single interaction — horizontal drag — rotates the prevailing wind vector through 360°, and the entire dune field reshapes continuously in response. Horns elongate downstream, slip faces steepen or relax, transverse ridges align perpendicular to the new wind bearing. This is a falsifiable geomorphology sketch, not an abstract art piece. The visual language is stark: overhead sun, matte ochre surface, no atmosphere effects beyond subtle heat shimmer near crests.

## Palette

- **#C2956B** — Base sand tone. Mid-ochre, desaturated warmth. Used as the default surface color on neutral-aspect slopes.
- **#1A0F07** — Background / deep shade. Near-black with warm undertone. Reads as void behind the silhouette and in deep inter-dune troughs.
- **#E6C89C** — Sun-facing highlight. Pale wheat-cream applied to windward slopes angled toward the sun vector. Also used for typography.
- **#8B6914** — Shadow/trough accent. Dark golden-brown for leeward faces and concavities where self-shadow term darkens the surface.

No purple, no blue, no teal. No gradient sky.

## Type

- **Display:** Canela (CDN-loaded serif with optical sizing). Large, set in the upper-left viewport area at ~clamp(2rem, 5vw, 4.5rem). Title reads "Aeolian Dune Field." Weight: regular or light. Tracking: slightly expanded (+0.02em).
- **Body / UI hint:** Space Mono. Small (~0.75rem), uppercase or small-caps. Single instruction line: "DRAG TO ROTATE WIND · 0°–360°". Positioned directly below the title with 0.5rem gap. Color: #E6C89C at 70% opacity.

No other typographic elements. No footer, no logo lockup, no navigation.

## Layout

Full-viewport canvas (`width: 100vw; height: 100vh; display: block`). Body has `margin: 0; overflow: hidden`. Canvas is the sole layout element. Typography overlay is absolutely positioned in the upper-left with padding of `clamp(1.5rem, 4vw, 3rem)`. The text sits on top of the canvas via `position: absolute; z-index: 1`. No scrollbars, no sidebars, no header bars. The canvas receives all pointer events except those landing on the text overlay (which gets `pointer-events: none`).

Camera setup: perspective projection, positioned above and slightly behind the dune field center, looking down at ~30–45° angle. Orbit is NOT implemented — camera is fixed. The only camera movement is a very slow ambient drift (±2° azimuth oscillation over 30 seconds) to give life without requiring user orbit input. FOV ~50° to keep the field readable at distance while allowing detail visibility.

## Motion

1. **Entrance (2s):** All vertex displacements start at zero — a flat plane. A `uRevealProgress` uniform eases from 0 to 1 over 2 seconds using `smoothstep(0, 1, t)`. In the vertex shader, displacement is multiplied by a distance-from-origin mask: vertices nearest the camera reveal first, creating a radial wave of dune formation sweeping outward. Easing: cubic-in-out for organic feel.

2. **Ambient heat shimmer (continuous):** Post-process fullscreen pass. Sample the rendered framebuffer with UV coordinates offset by `sin(worldX * freq + time * speed) * amplitude` in the V direction only. Amplitude: max 1.5 pixels. Frequency tuned so shimmer bands are ~20px wide on screen. Apply only above a luminance/elevation threshold so valley floors remain sharp.

3. **Interaction — wind scrub (real-time):** Pointer-down starts tracking. Horizontal delta maps linearly to `uWindDir` (0 to 2π radians). On each frame, the JS lerps the current uniform value toward the target over 200ms (`lerp(current, target, 0.12)` per frame at 60fps). The vertex shader's dune-shaping function reads `uWindDir` to orient barchan asymmetry. The result: dragging left or right causes the entire field to morph fluidly — horns swing, ridges rotate, slip faces redistribute steepness. Release pointer: wind holds at final position. No snap-back.

4. **Ambient camera drift (subtle):** Camera azimuth oscillates ±2° over a 30-second period via a sine function added to the view matrix rotation. Period is long enough to feel environmental, not distracting.

## Constraints

- Single .html file. Zero external dependencies except font CDN links.
- Raw WebGL2. No Three.js, no R3F, no Babylon, no regl, no twgl.
- Terrain grid: minimum 200×200 vertices, maximum 512×512. Target 256×256 for 60fps on integrated GPUs.
- All geometry procedural. No loaded meshes, no heightmap images, no textures of any kind.
- Lighting: Lambertian diffuse only. No PBR, no SSR, no SSAO, no bloom. Hard or self-shadowed leeward faces.
- No particle systems. No volumetric fog. No skybox. No gradient backgrounds.
- Clear color: #1A0F07.
- Canvas must fill viewport responsively on resize. Re-generate index buffer on resize if grid dimensions change.
- Interaction must work on touch devices (touchstart/touchmove mapped identically to mouse drag).
- Performance budget: <16ms frame time at 1920×1080 on Intel UHD 620 or equivalent.

## Acceptance criteria

- [ ] Scene loads to a flat sand-colored plane within 500ms, then ripples into dune morphology over 2 seconds with visible radial cascade from camera-near to camera-far.
- [ ] At least 3 distinct barchan crescent shapes are visible simultaneously in the default view, each showing a gentle windward slope and a noticeably steeper leeward slip face.
- [ ] Horizontal drag rotates the wind direction smoothly; releasing mid-drag holds position with no spring-back.
- [ ] At 0° wind vs 90° wind vs 180° wind, the dune silhouettes are visibly different in horn orientation and ridge alignment — screenshot comparison confirms morphological change.
- [ ] Heat shimmer is present as a subtle distortion band above dune crests but does NOT obscure terrain readability or create visible banding artifacts.
- [ ] Surface color transitions between #C2956B (neutral), #E6C89C (sun-facing), and #8B6914 (shadow) are clearly distinguishable in the rendered output.
- [ ] Background is solid #1A0F07 with no gradient, no stars, no clouds, no atmospheric glow.
- [ ] Typography renders in Canela and Space Mono at specified sizes and positions. No fallback-to-serif flash exceeding 200ms.
- [ ] No console errors. No WebGL warnings about precision or unsupported extensions on Chrome 120+.
- [ ] Frame rate remains ≥55fps during active drag interaction at 1920×1080 resolution on a machine with integrated graphics (verifiable via `requestAnimationFrame` timing log).

## Type pairing
Canela + Space Mono
