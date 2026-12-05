## Concept
A single sheet of digital washi paper occupies the entire visual field. It begins perfectly flat, seen from directly above, then the camera pulls into a three-quarter perspective revealing depth. The viewer drags vertically to fold the sheet — a vertex-shader-driven interpolation transforms the flat UV grid into a complex Miura-ori tessellation with deep angular valleys. The fold topology IS the interface: no buttons, no sliders, just one axis of physical gesture that reveals impossible geometry emerging from a plane. Material honesty is paramount — matte diffuse paper with visible fiber grain, lit by a single raking source that carves shadow into every crease valley.

## Palette
- **#F7F3ED** — Washi white. Paper albedo, type color, the warmth of handmade fiber.
- **#1A1A1A** — Ink black. Scene background clear color, negative space, the void the paper floats in.
- **#C84B31** — Vermillion accent. Used only for the studio credit line. A single warm-red punctuation mark against the monochrome paper world.

No gradients, no additional hues. The tension is entirely between warm-white surface and near-black absence, with one red signature.

## Type
- **Display:** Zilla Slab 600 — geometric slab serif with quiet authority. Used for 'Tensor Fold' title at 28px.
- **Body/Caption:** IBM Plex Sans Condensed 400 — engineered narrow grotesque. Used for 'Kōri Studio' credit at 13px and the interaction hint at 12px.
- Both loaded from Google Fonts. No system fonts permitted anywhere.

## Layout
Full-viewport WebGL canvas with zero margins. Two HTML text overlays positioned absolute in the top-left corner with 24px padding. Interaction hint ('drag' + chevron) appears bottom-center at 60% opacity, fades permanently on first pointer interaction. Nothing else exists on the page — no header, no footer, no nav, no scrollable content beneath.

## Motion
1. **Entrance (2.4s):** Orthographic top-down → perspective 3/4 orbit. Cubic-bezier(0.22,1,0.36,1) easing on all camera parameters simultaneously. The flat sheet appears to breathe into dimensionality as the projection warps.
2. **Ambient (continuous):** Normal-map noise offset oscillates sinusoidally at 0.3Hz with amplitude 0.002 UV units. Simulates microscopic fiber settling — barely perceptible but alive.
3. **Interaction (vertical drag):** Pointer Y-delta maps linearly to u_foldT ∈ [0,1]. Vertex shader smoothsteps this value for organic acceleration curve. Crease darkening responds in real-time as dihedral angles sharpen. State holds on release — no snap-back, no animation.

## Constraints
- Raw WebGL2 only. No Three.js, no R3F, no Babylon. Inline math utilities for mat4/mat3/vector operations.
- Minimum 128×128 vertex grid, target 256×256. Performance budget: 60fps on integrated GPU.
- Diffuse-only shading model. No specular highlights, no environment maps, no SSR. Paper is non-metallic and fully diffuse.
- Single directional light. No ambient occlusion pass, no shadow mapping — crease darkness is computed purely from inter-face normal products in the vertex shader.
- No post-processing. No bloom, no FXAA, no vignette shaders.
- Background clear: #1A1A1A exactly.
- Single file HTML. External requests limited to Google Fonts CSS.
- Responsive: canvas resizes to fill viewport on window resize event. Aspect ratio handled via projection matrix update.
- Touch-compatible: pointer events used, touch-action: none on canvas.

## Acceptance criteria
- [ ] Page loads to a flat white square centered on black background within 1 second.
- [ ] Camera animates from orthographic top-down to perspective 3/4 view over exactly 2.4s with smooth easing — no jitter or step.
- [ ] Vertical drag continuously changes fold state from flat to fully folded; releasing holds position.
- [ ] Crease regions visibly darken compared to flat panels — contrast ratio between crease and flat areas ≥ 1.6:1 at full fold.
- [ ] Paper surface shows subtle fiber grain texture (visible at close inspection, not noisy from normal distance).
- [ ] Micro-wrinkle normal perturbation is observable over 3+ seconds of stillness (breathing motion present).
- [ ] Exactly three colors appear: #F7F3ED (paper/type), #1A1A1A (background), #C84B31 (credit line only).
- [ ] Typography renders in Zilla Slab and IBM Plex Sans Condensed — verify via font loading check.
- [ ] No buttons, no sliders, no navigation, no scroll indicators, no modal dialogs exist in the DOM.
- [ ] Runs without console errors in Chrome, Firefox, Safari latest.
- [ ] Frame rate does not drop below 45fps during active drag on a machine with integrated graphics.

## Type pairing
Zilla Slab + IBM Plex Sans Condensed
