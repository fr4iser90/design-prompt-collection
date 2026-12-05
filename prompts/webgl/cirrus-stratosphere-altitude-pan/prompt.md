Build a single-file HTML page containing a full-viewport raw WebGL canvas that renders a vertical atmospheric pan through layered volumetric clouds using raymarching in a fragment shader. No Three.js, no libraries — only WebGL 2 context with custom GLSL.

RENDERER STACK: Raw WebGL 2. A fullscreen quad with a single fragment shader performing deferred volume compositing. The shader raymarches through a 3D texture (or procedurally generated 3D noise via FBM) representing cloud density fields. At least two octaves of Worley or Perlin noise are warped and composited to form distinct cloud strata at different altitudes. Scattering model: simplified Mie phase function for forward-scattering glow around the sun disc, plus Rayleigh tinting for the sky gradient. The sun is a directional light source positioned upper-right; its scatter contribution must visibly change color temperature as camera altitude drops (cooler blue-white at top, warmer amber-gold when passing through denser lower decks).

SCENE GEOMETRY / VOLUME LAYOUT: Define exactly three horizontal cloud decks stacked vertically in world space:
1. **Cirrus** (highest, ~35,000–40,000 ft mapped): very low density, high anisotropy, stretched horizontally via UV scaling on the noise input — thin wispy filaments. Near-zero opacity from above; reveals delicate structure when viewed edge-on during camera descent.
2. **Altostrat** (~20,000–25,000 ft mapped): medium density, moderate horizontal extent, softer edges via wider density falloff. Acts as a visual midground layer.
3. **Cumulonimbus** (~5,000–10,000 ft mapped): high density, tall vertical columns breaking upward through the altostrat layer, dark undersides achieved via ambient occlusion approximation in the density integration step.

Each deck's density field is sampled at different Y-slabs in the raymarch loop. Density transitions between decks use smoothstep blending over a configurable transition height so layers dissolve rather than cut.

CAMERA: Orthographic or narrow-perspective projection looking straight ahead (-Z). Camera position is driven entirely by a normalized scroll value (0 = top/stratosphere, 1 = bottom/cumulonimbus base). Scroll interpolation uses exponential easing (lerp factor ~0.06 per frame) so the camera glides smoothly rather than snapping. At scroll=0 the viewport is mostly clear blue sky with faint cirrus wisps near the bottom edge. At scroll=1 the viewport is filled with the dark cumulus mass and warm scattered light bleeding through gaps.

SUN AND ATMOSPHERE: A single directional light simulates the sun. Implement at minimum: Rayleigh scattering for the sky gradient (blue zenith fading to pale horizon), Mie scattering halo around the sun disc position. The atmosphere color shifts subtly with altitude parameter — more saturated deep blue at top, warmer haze at bottom.

NOISE DRIFT: All cloud noise fields translate laterally (X-axis) at different speeds per deck: cirrus fastest (~0.02 units/sec), altostrat medium (~0.008), cumulonimbus slowest (~0.003). This creates visible parallax depth even when the camera is stationary. Use time uniform to drive offset.

SCROLL INTERACTION: Listen to wheel events (and touch-drag delta on mobile). Map accumulated scroll to a target altitude value clamped [0,1]. Each frame, lerp current altitude toward target. When altitude crosses a deck boundary (e.g., 0.3, 0.6), trigger a brief density bloom: multiply near-field density by 1.5 for ~200ms then decay back to normal. This gives a visceral "passing through" sensation without any hard cut.

UI OVERLAY (minimal, non-intrusive):
- Top-left: brand name "Tropopause Atlas" in Ogg Display Bold, #B8C9D9, small size (14px equivalent), letter-spacing 0.12em, uppercase.
- Bottom-center: altitude readout showing current simulated feet (interpolated between 40,000 and 5,000 based on scroll), in Söhne Mono Regular, #B8C9D9 at 60% opacity.
- On load (scroll=0): title "Cirrus Altitude Pan" fades in centered, large Ogg Display Bold, white (#FFFFFF), then fades out after 2 seconds or on first scroll.
- No other chrome. No buttons. No navigation. No borders. The canvas IS the interface.

COLOR PALETTE (exact hex):
- Background/deep sky: #1A1E2A (dark navy-black)
- Cloud highlight / UI text: #B8C9D9 (pale steel blue)
- Mid-atmosphere accent / altostrat tint: #5A7A9A (muted slate blue)
- Sun scatter warm tone: interpolate toward #E8C87A at low altitudes within shader.

HARD CONSTRAINTS:
- Single HTML file, no external dependencies.
- Shader must compile on WebGL 2 without extensions beyond standard derivatives.
- Maintain ≥30fps on integrated GPU at 1280×720 — limit raymarch steps to 64 maximum, use early termination when transmittance < 0.01.
- No particle systems. No sprite-based fake clouds. Volume is real raymarched density.
- No purple gradients. No SaaS header bar. No product cards. No CTA buttons.
- Canvas must be full-viewport (100vw × 100vh), resize-responsive.
- Font loading via Google Fonts link for Ogg and fallback to Cormorant Garamond if Ogg unavailable; Söhne Mono falls back to JetBrains Mono.

ACCEPTANCE CRITERIA:
1. Opening the file shows a clear blue-grey stratospheric scene with faint cirrus wisps — not a black screen or flat color.
2. Scrolling downward reveals progressively denser cloud layers with visible structural difference between cirrus (wispy/stretched), altostrat (soft/sheet-like), and cumulonimbus (tall/dense/dark-bottomed).
3. Mie scattering halo is visible around the sun position and shifts warmer at lower altitudes.
4. Noise drifts laterally at perceptibly different speeds per layer.
5. Camera movement is smooth (no stutter/jump) via exponential interpolation.
6. UI text is legible against all background states.
7. Performance holds ≥30fps at 720p on a mid-range laptop GPU.
8. No console errors, no shader compilation warnings.
