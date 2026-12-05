## Inversion Layer — Raw WebGL Volumetric Raymarcher

Build a single-file HTML page containing a full-viewport WebGL canvas that renders a real-time volumetric fog simulation of a thermal inversion layer trapping smog over a procedural concrete city grid. The scene is a raw WebGL implementation — no Three.js, no libraries beyond a minimal math helper if needed. Everything runs in one HTML file.

**Renderer stack:** Raw WebGL2 with a fullscreen quad fragment shader performing raymarching through a 3D volume. Use a simple vertex shader for the quad and encode all scene logic in the fragment shader. Target 60fps on integrated GPU by limiting raymarch steps to 64 with adaptive step size.

**Scene composition:** Below the inversion boundary sits a procedural cityscape rendered via signed distance functions (SDFs) in the same raymarch pass. The city consists of rectangular brutalist blocks of varying heights (5–15 story equivalents), arranged in a loose grid with narrow gaps forming urban canyons. Blocks use flat concrete material — no textures, just diffuse shading with a cool grey tone (#2C2C34 base). Building edges are sharp, no bevels. Ground plane is a dark asphalt tone slightly darker than building faces.

**Volumetric atmosphere:** Above approximately 60% of the scene height, a dense smog layer exists. This is NOT uniform fog. It is a height-dependent volume with:
- A sharp lower boundary (the inversion ceiling) where density drops from near-opaque to zero over roughly 20 units of virtual space
- 3D Perlin noise (at least 3 octaves) displacing this boundary vertically, creating undulating tendrils and breaks
- Density modulated by altitude bands: thickest at mid-altitude within the layer, thinning toward both the top and the boundary edge
- Color: warm grey-brown (#B8AFA6) when lit from above, shifting to deeper charcoal (#2C2C34) in shadow/depth
- Light scattering: simulate forward scattering with a single directional light (sun position high and slightly behind camera). Inside the dense volume, light attenuates exponentially. At the boundary edge, god-ray-like shafts should appear where the sun grazes through noise-induced gaps — these are emergent from the density field, not painted on.

**Camera behavior:** Camera starts positioned well above the inversion layer, looking down. The view is almost entirely obscured by dense grey-brown volume. On load, begin a slow automatic descent (0.3 units/second) to demonstrate the effect. After the first interaction or after 4 seconds, switch to user control.

**Primary interaction — altitude scrub:** Mouse Y position (or touch Y) maps to camera altitude. Top of viewport = highest altitude (fully clear, looking down at the smog deck from above). Bottom of viewport = street level inside the urban canyon, with the inversion layer visible above as a ceiling of trapped haze. Horizontal mouse movement adds slight lateral drift (parallax) but does not rotate the camera — maintain the forward/downward viewing angle throughout. Map smoothly with easing (no jerky jumps).

**Rendering honesty constraints:**
- No bloom post-processing unless it stays subtle (< 0.1 intensity) and serves only to prevent banding
- No color grading overlay
- No particles floating in the air
- Smog must read as POLLUTION — heavy, low-frequency, chemically dense — not as decorative mist or cinematic haze
- Building geometry must be legible when camera reaches street level
- The inversion boundary is the visual hero: its transition from clarity to opacity must feel like crossing a physical threshold

**UI overlay:** Minimal. Title "INVERSION LAYER" in Redaction Display font (fallback: monospace condensed) positioned top-left, small, white (#B8AFA6). Below it, altitude readout in Fira Sans Condensed showing current virtual meters (e.g., "ALT 340m"). An accent line in #D45A3A separates title from data. All UI text uses pointer-events: none so it never blocks interaction. No other UI elements.

**Performance budget:** Single draw call for the raymarch pass. Uniform buffer for time, camera position, light direction. No framebuffer objects required unless needed for temporal smoothing (optional). Shader must compile without warnings on Chrome/Firefox/Safari WebGL2.
