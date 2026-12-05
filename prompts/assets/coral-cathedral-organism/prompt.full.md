## Concept

Coral Cathedral Organism is a 3D hero mesh family presenting nine authored bio-architectural structures that merge Gothic cathedral massing with coral colony growth logic. Built by REEFBUILD ARCHITECTURAL CO within the studio interface, these are production-ready meshes intended for game environments, architectural visualization, or world-building projects. Each piece demonstrates deliberate form-authorship: vault arches derived from branching coral bifurcation, buttress clusters grown like fan corals, spires that taper with polyp crowns. The pack reads as a cohesive kit — one organism system expressed at different architectural scales. The studio viewer lets users orbit each piece, activate a cross-section clip plane to study internal skeleton topology, navigate via filmstrip, and download the full collection as GLB binary or PNG atlas contact sheet. This is an asset delivery tool, not a marketing page or game experience.

## Pack type

3D hero mesh family — authored sculptural forms with filmic PBR materials. Nine distinct pieces sharing one visual DNA. Delivered as downloadable GLB (full scene or per-piece), PNG atlas (2048²), and SVG silhouette outlines. No primitives, no placeholders, no low-poly abstraction masquerading as finished art.

## Style bible

**Materials & Color Roles:**
- Base calcareous body: #F5E6D3 (warm bone-white limestone, roughness 0.7, metalness 0.0)
- Iron-rich erosion staining: #E8756A (salmon-coral oxidation bands, applied as color variation in crevices and lower strata)
- Active bioluminescence: #00BFA6 (cyan-teal emissive on polyp tips, intensity animated 0.3–1.2)
- Deep substrate shadow: #2C1810 (dark earth tone in recesses, ambient occlusion baked into vertex colors)
- Calcium bloom highlight: #FFF8F0 (chalk-white specular peaks on newest growth edges)

**Edge Language:** Organic-but-intentional. Branching follows Fibonacci-adjacent bifurcation at 28–35° angles. Edges are never jagged-noise; they follow accretion growth paths. At silhouette level, each piece must read as its architectural type (vault, tower, bridge, etc.) without relying on surface texture.

**Light Setup:** Key light upper-left, warm temperature (simulated via light color #ffe4c4), intensity 1.8. Fill from below-right, cool (#b0e0ff), intensity 0.4. Hemisphere light for ambient, sky=#1a2f3f ground=#2C1810. Rim effect achieved purely through emissive polyp placement, not post-processing.

**Surface Detail Rules:** Horizontal erosion strata every 0.15–0.3 units. Micro-pitting via normal map (canvas-generated Perlin noise thresholded). Smooth calcified flow zones on upper/newer sections contrast with rougher weathered lower portions. Polyp openings are circular depressions with emissive interior.

## Inventory

| # | Piece Name | Role | Approx Scale |
|---|-----------|------|-------------|
| 1 | Nave Vault | Primary cathedral arch | 3.0 units tall |
| 2 | Buttress Cluster | Flying support ×3 | 2.2 units tall |
| 3 | Spire Colony | Branching tower | 2.8 units tall |
| 4 | Foundation Plate | Base anchor tendrils | 1.5 units wide |
| 5 | Water Channel Bridge | Spanning arch | 2.0 units span |
| 6 | Polyp Crown Fragment | Bioluminescent detail study | 0.8 units tall |
| 7 | Erosion Cross-Section | Half-cut internal view | 2.5 units tall |
| 8 | Juvenile Sprig | Growth-stage variant | 0.6 units tall |
| 9 | Symbiotic Node | Connector/linking piece | 1.0 unit diameter |

Total: 9 meshes. Target poly budget: 15k–40k triangles per hero piece, 5k–10k for fragments. All share identical material system and surface treatment density.

## Download

Users receive three export options via studio buttons:
1. **GLB Export** — Full pack as single .glb file using Three.js GLTFExporter. Includes all 9 meshes positioned in grid layout with materials embedded. Alternative: per-piece export when individual piece is selected.
2. **PNG Atlas** — 2048×2048 contact sheet rendered client-side via offscreen canvas. Each piece occupies a cell with label text beneath. Neutral #808080 background, consistent lighting angle.
3. **SVG Silhouettes** — Vector outline extraction from mesh geometry projected to front-facing orthographic view. One combined SVG with all 9 outlines, or individual per piece.

Export triggers immediate browser download. No server dependency.

## Viewer

**Layout:** Full-viewport Three.js WebGLRenderer canvas. Floating control panel anchored right (280px wide, frosted glass panel). Bottom filmstrip bar (height 100px) shows all 9 thumbnails horizontally scrollable.

**Orbit Controls:** OrbitControls with enableDamping=true, dampingFactor=0.05. Auto-rotate toggle button. Zoom range: minDistance=2, maxDistance=15. Pan enabled with screenSpacePanning=true.

**Clip Plane Interaction:** Vertical slider (range input, styled) mapped to 0–100%. Drives THREE.Plane(normal=new THREE.Vector3(0,-1,0)) position from top to bottom of active mesh. When clip is active (>0%), internal faces render with wireframe overlay in #00BFA6 and slightly transparent material showing skeleton lattice topology.

**Filmstrip Navigation:** Bottom bar shows 9 thumbnails (80×80px each, rendered once on load). Click swaps active mesh with a 0.4s grow-from-base animation (scale Y from 0 to 1, ease-out). Active thumbnail has #00BFA6 border indicator.

**Info Panel:** Below control panel shows: piece name (Playfair Display SC), triangle count, bounding box dimensions, material notes, suggested use case.

**Poster Frame @1.5s:** On initial load completion, camera settles at 45° elevation, 8 units distance. All 9 pieces visible in 3×3 grid arrangement. Bioluminescence at peak. Center piece (Erosion Cross-Section) shows clip at 50%. This composition is the screenshot-worthy moment.

## Motion

- **Entrance:** Each piece grows upward from its base over 1.2s using scale.y animation with elastic easing. Staggered 0.15s between pieces on initial load.
- **Ambient:** Polyp emissive intensity pulses sinusoidally (period 2.4s, phase offset per polyp cluster creating wave effect along ridgelines). Subtle vertex displacement on bioluminescent areas (±0.02 units, breathing effect).
- **Interaction:** Clip plane responds immediately to slider input. Orbit auto-rotate speed 0.3 rad/s. Filmstrip transitions use cubic-bezier(0.34, 1.56, 0.64, 1) for slight overshoot.

## Palette

Five-color system with strict role assignment:
- **#F5E6D3** — Primary body color (calcareous limestone base)
- **#E8756A** — Accent/staining (erosion oxidation, UI hover states, warning indicators)
- **#00BFA6** — Bioluminescence/emissive (polyp glow, clip-plane wireframe, active states)
- **#2C1810** — Shadow/substrate (deep recesses, background gradient start, text on light)
- **#FFF8F0** — Highlight/bloom (specular peaks, new growth edges, text on dark)

No additional hues permitted. All variation derives from value shifts within these five anchors.

## Type

- **Display:** Playfair Display SC — used for piece names, pack title, section headers. Weight 700, letter-spacing 0.02em.
- **Body:** Source Sans 3 — used for labels, measurements, descriptions, button text. Weights 400/600.
- **Monospace fallback:** System monospace for polygon counts and technical values.
- Minimum size: 12px for labels, 14px for body, 24px+ for display headers.

## Layout

Single-page application. Viewport-filling canvas dominates (≥75% of screen area). Control panel floats right with 16px margin. Filmstrip docks bottom. Info panel stacks below controls. On resize, canvas reflows, panels maintain fixed pixel widths. No scrolling required at 1024×768 minimum.

## Constraints

- Single HTML file output, zero build steps
- Three.js r160+ via CDN (unpkg or jsdelivr)
- GLTFExporter imported from Three.js examples CDN path
- ALL geometry created procedurally in JavaScript (BufferGeometry, ExtrudeGeometry, LatheGeometry, or custom vertex manipulation)
- NO external .glb/.obj/.fbx files loaded
- NO image textures loaded from URLs — all textures generated via Canvas2D then applied as CanvasTexture
- NO Blender, Godot, or external DCC tools referenced
- NO marketing copy about downloading — this IS the download tool
- NO purple-glow SaaS chrome, NO cream+terracotta clichés
- NO stick figures, emoji kits, primitive cubes/spheres as hero content
- Must run at 60fps on mid-range hardware (integrated GPU acceptable)
- Responsive down to 1024px viewport width
- All interactive elements keyboard-accessible

## Acceptance criteria

1. ✅ All 9 meshes render with visually distinct architectural silhouettes — no two pieces share the same outline shape category
2. ✅ OrbitControls function smoothly with damping; auto-rotate toggles on/off via button
3. ✅ Clip plane slider reveals internal geometry continuously from 0% to 100% without z-fighting artifacts
4. ✅ GLB download button produces a valid .glb file containing all 9 meshes with PBR materials intact
5. ✅ PNG atlas renders as 2048×2048 image with all 9 pieces in labeled grid on neutral background
6. ✅ Bioluminescent emissive animation is visible on polyp surfaces with staggered wave pattern
7. ✅ Filmstrip thumbnails are clickable and swap the active mesh with grow-in animation
8. ✅ At 1.5 seconds after load, the poster-frame composition is visible (3×3 grid, elevated camera, peak glow)
9. ✅ Zero primitive shapes (cube, sphere, cylinder) visible as standalone hero content — all are sculptural organic forms
10. ✅ File runs as single HTML with no errors in console, no external asset loads beyond Three.js CDN
11. ✅ Color usage strictly limited to the five defined hex values and their computed variations
12. ✅ Typography uses Playfair Display SC for headers and Source Sans 3 for body — no Inter, Roboto, or Arial anywhere
