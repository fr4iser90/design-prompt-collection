**Deliverable:** single-file HTML/CSS/JS. Stack: Three.js (r160+), custom GLSL raymarching fragment shader for volumetric scattering.

---

Build a full-viewport WebGL scene depicting the interior of a Gothic cathedral nave rendered entirely through volumetric light. The hero is not geometry but atmosphere: ray-marched godrays streaming through tall clerestory windows, carving luminous shafts through layered fog that fills the space between columns and vault ribs.

**Scene geometry.** Construct a simplified nave interior from Three.js BufferGeometry or instanced meshes: two parallel rows of cylindrical columns (8 per side, radius 0.4, height 8, spacing 3.5 along Z), a ribbed vault ceiling approximated by extruded arch profiles spanning 10 units wide, and a flat stone floor plane. Clerestory windows are rectangular openings (2×3 units) placed high on both walls (y=7 center), evenly spaced every 3.5 units along Z. The nave extends 40 units along the Z-axis. All surfaces use MeshStandardMaterial with roughness 0.92, metalness 0.0, color #1A1510 — dark weathered stone that absorbs rather than reflects, letting volumetric light dominate.

**Volumetric raymarching shader.** Write a custom ShaderMaterial applied to a fullscreen quad rendered after the scene (post-process pass). This shader performs 64-step ray marching through a 3D density field composed of:
1. A base exponential fog layer (density falloff from y=0 upward, base density 0.03).
2. Directional beam volumes: for each clerestory window, define a cone frustum projecting inward and downward at 35° from horizontal. Inside these frustums, density increases to 0.12 with soft radial falloff (smoothstep on distance from beam axis).
3. Henyey-Greenstein phase function (asymmetry factor g=0.6 forward-scatter) modulated by the angle between view ray and primary light direction (sun vector normalized, pointing from upper-right-rear).

Accumulate scattered light color as warm gold (#C9943E) multiplied by local density and phase. Apply Beer-Lambert absorption for the transmitted component. Output composited over the scene render target.

**Dust motes.** Spawn 2000 particles as a Points object with custom ShaderMaterial. Each particle has position randomized within beam-cone volumes only (not uniformly in space). Vertex shader applies Brownian motion: position += vec3(noise(t*0.3)*0.02) per frame using simplex noise seeded by particle ID. Fragment renders a 2px soft circle with opacity 0.4–0.7, pulsing via sin(time*0.8 + seed)*0.15 to simulate air-current density variation. Color: #E8DFD0 at 60% opacity.

**Camera and interaction.** Camera starts at position (0, 1.6, -18) looking down +Z toward the altar end. Scroll input (wheel event, normalized delta) maps to camera.position.z advancement at rate 0.008 units per pixel scrolled. Clamp z range to [-18, 18]. No orbit controls. Camera Y locked at 1.6 (eye height). Camera always faces +Z with subtle parallax sway: rotation.y oscillates ±0.5° via sin(time*0.15) for organic stillness.

**Lighting.** One DirectionalLight positioned at (5, 12, -10), intensity 2.8, color #C9943E, casting no shadow map (shadows are faked by the volumetric shader's occlusion term — sample scene depth texture to attenuate beams behind columns). AmbientLight at intensity 0.05, color #1A1510.

**Typography overlay.** Title "NAVE LIGHT" in Cormorant Unicase (Google Fonts), weight 700, size clamp(2rem, 5vw, 4.5rem), color #E8DFD0, positioned top-left with 8vh margin. Subtitle line below in Sora weight 300, size 0.9rem, letter-spacing 0.12em: "Lithurgica · Volumetric Architecture Study." Both fade in over 2.4s ease-out on load. Opacity drops to 0.3 once user scrolls past z=-10.

**Hard constraints.** No external textures or model files — all geometry procedural. No post-processing bloom or lens flare — volumetric scatter IS the glow. Ray march step count must remain ≤64 for 60fps on integrated GPU. Canvas must fill viewport with no scrollbar. Background color of document: #1A1510. Total JS payload under 12KB excluding Three.js CDN import. Test: on a 2020 MacBook Air M1, scene must sustain ≥45fps at 1440×900.
