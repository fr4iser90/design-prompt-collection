## Concept
BRUTALIST CONCRETE MEGAWALKER is a production-ready 3D hero mesh family for strategy and tactics games. The thesis: mechs built from poured concrete rather than metal — heavy, permanent, architecturally rooted. Every mesh reads as cast-in-place infrastructure given locomotion. Board-form texture (wood plank impressions) covers primary surfaces. Exposed rebar at joints signals engineering honesty. Hydraulic pistons provide the only moving parts, rendered in dark brushed steel. The aesthetic rejects sleek sci-fi chrome entirely; this is mass, weight, and permanence expressed through brutalist architectural language translated into mechanical form.

Eight meshes share one proportional grammar: massive rectangular volumes, thick columnar supports, angular overhanging plates, and visible piston assemblies at every articulation point. The family spans roles from heavy assault (Breach Breaker) to logistics (Crane Loader) to static defense (Shield Bulwark), but all read as siblings from the same foundry.

## Palette
Five colors govern the entire pack:
- #8C8C8C — Primary concrete surface (mid-gray, slightly warm)
- #4A4A4A — Dark concrete / hydraulic steel body
- #D4C5A9 — Formwork wood impression tint / aggregate exposure
- #CC4400 — Rust-orange rebar patina / interaction highlight accent
- #2B2B2B — Deep shadow / background / darkest recesses
Derived tints allowed: lighten #8C8C8C toward #B0B0B0 for highlights; darken toward #1A1A1A for deep crevices. No other hue families permitted.

## Type
Studio chrome typography:
- Display/Heading: Oswald (Google Fonts), weight 600–700, used for pack title, mesh names, section headers. Condensed geometric forms echo the brutalist architecture theme.
- Body/Mono: Space Mono (Google Fonts), weight 400, used for triangle counts, file sizes, coordinate displays, manifest data, technical annotations. Monospaced rhythm reinforces engineering-documentation feel.
Both fonts load from Google Fonts CDN. No Inter, Roboto, Arial, or system-ui fallbacks in visible chrome.

## Layout
Kit-grid: 4-column × 2-row responsive grid filling viewport width (max-width 1400px, centered). Each cell contains a 3D canvas thumbnail (aspect ratio 1:1) rendering one mesh on a circular concrete pedestal. Below each thumbnail: mesh name in Oswald, role tag in Space Mono (e.g., 'SIEGE', 'RECON', 'STATIC'). Expanded view: full-viewport Three.js canvas with floating info panel (top-right, 280px wide) showing mesh stats. Bottom toolbar: icon buttons for Reset, Wireframe, Export GLB — styled as flat rectangles with 2px border, no border-radius, matching #4A4A4A on #2B2B2B background.

## Motion
Entrance: Grid cards stagger-fade in (opacity 0→1, translateY 12px→0) over 400ms each, 80ms delay between cards, triggered on DOMContentLoaded. Preview orbits begin immediately per card once visible (IntersectionObserver). Ambient: Continuous Y-axis orbit at 0.3 rad/s on thumbnails; expanded view defaults to auto-orbit until user interacts. Interaction: OrbitControls with damping factor 0.08; joint-click detection via raycasting highlights articulation arc with #CC4400 wireframe overlay (LineSegments geometry); double-click resets camera to default position (azimuth 45°, elevation 30°, distance = 2.5× bounding sphere radius). Export triggers GLTFExporter.export() and initiates browser download.

## Pack type
3D hero mesh family — eight procedurally constructed meshes using Three.js BufferGeometry. No imported models. Each mesh targets 3k–8k triangles at LOD0. Geometry includes: main body volumes (box-derived with chamfered edges), limb segments with piston cutouts, rebar cylinders at joints (6-sided cross-section, ribbed via vertex displacement), and surface detail panels suggesting formwork seams. All meshes share four PBR materials defined by MeshStandardMaterial with procedural or canvas-generated textures.

## Style bible
Materials:
- Concrete Main (#8C8C8C): roughness 0.92, metalness 0.0, normal map showing horizontal board-form grain (generated via canvas noise with periodic horizontal bands every 24px). Base color has subtle warm variation ±3%.
- Concrete Dark (#4A4A4A): roughness 0.88, metalness 0.02, same grain pattern offset. Used for recessed panels and lower leg sections.
- Rebar Steel (#CC4400): roughness 0.7, metalness 0.6, slight bump for rib pattern. Applied only to joint connector cylinders and exposed reinforcement bars.
- Hydraulic Chrome (#4A4A4A variant): roughness 0.3, metalness 0.85, applied to piston rod surfaces only (cylinder shafts). Body housings use Concrete Dark.

Edge language: All box primitives have chamfered corners (bevel width 2–4% of edge length). Achieved via custom BufferGeometry construction — vertices inset along adjacent faces to create 45° chamfer strips. No sharp 90° external corners on any visible surface.

Silhouette rules: Torso width ≥ 1.4× leg width. Shoulder plates extend 15% beyond torso laterally. Head (sensor cluster) is recessed below shoulder line — never protruding above. Legs are columnar with visible gap at knee filled by piston assembly.

Lighting: Single DirectionalLight (warm white, intensity 1.2, position [-3, 5, 2]) simulating skylight. HemisphereLight (sky: #D4C5A9 at 0.3 intensity, ground: #2B2B2B at 0.15) for ambient fill. No PointLights, no SpotLights, no environment maps.

## Inventory
Mesh count: 8 hero meshes.
1. Heavy Walker — bipedal siege mech, largest footprint, dual arm-mounted mortars
2. Scout Strider — light quadruped, elongated legs, sensor mast head
3. Artillery Pillar — stationary platform, splayed base anchors, elevated barrel
4. Shield Bulwark — defensive unit, oversized forearm plate, low center of gravity
5. Crane Loader — support mech, overhead boom arm, claw gripper
6. Breach Breaker — close assault, reinforced fist blocks, shortened legs
7. Signal Spire — tall relay unit, antenna array crown, slender legs
8. Terrain Anchor — deployable fortification, spike base, no locomotion

Shared assets: 4 PBR materials, 1 texture atlas (2048×2048 canvas-generated), 1 ground decal tile (1024×1024), 1 manifest JSON.

## Download
Per-mesh GLB export via Three.js GLTFExporter. Each GLB contains: geometry (POSITION, NORMAL, TEXCOORD_0 attributes), material references, and node hierarchy. Texture atlas exported as separate PNG via canvas.toBlob(). Manifest JSON lists: mesh_name, triangle_count, bounding_box, recommended_camera_distance, material_assignments. All downloads triggered client-side — zero server dependency. File naming convention: megawalker-{mesh-name}.glb.

## Viewer
Kit-grid (4×2) with per-cell Three.js WebGLRenderer instances sharing a single animation loop. Expanded view replaces grid with single full-viewport renderer. Controls: OrbitControls (enableDamping, autoRotate). Toolbar buttons: Reset Camera (icon: crosshair), Toggle Wireframe (icon: grid-lines), Export GLB (icon: download-arrow). Info panel shows: mesh name, triangle count, dimensions in meters, material list. Poster frame at ~1.5s: all eight grid cells populated, meshes mid-orbit showing different angles, dramatic side-lighting catching rebar rust color against gray concrete, Oswald header 'MEGAWALKER PACK' visible top-left, badge '8 MESHES · GLB EXPORT' bottom-right in Space Mono.

## Constraints
- Single HTML file, no build step.
- Three.js r160+ via CDN (ES module importmap).
- GLTFExporter from three/addons/ CDN path.
- All geometry procedural — BufferGeometry with manual vertex positions/normals/uvs.
- No external .glb, .gltf, .obj, or image files loaded.
- Canvas-generated textures only (document.createElement('canvas') → CanvasTexture).
- Responsive: grid collapses to 2-col at <900px, 1-col at <600px.
- Performance: maintain 60fps with all 8 thumbnails rendering simultaneously; use requestAnimationFrame shared loop.
- No purple/violet gradients, no glassmorphism blur, no border-radius > 2px on UI elements, no marketing copy about downloading.
- Accessibility: canvas elements have aria-label describing mesh name.

## Acceptance criteria
1. ✅ Page renders eight distinct 3D meshes in a 4×2 grid without console errors or warnings.
2. ✅ Each mesh silhouette is unique and readable at 120px thumbnail size — no two meshes share identical outline.
3. ✅ Concrete surfaces display visible board-form grain texture (horizontal banding pattern) — not flat uniform gray.
4. ✅ Rebar elements appear at all joint connections with #CC4400 rust-orange coloring distinct from body concrete.
5. ✅ OrbitControls respond to mouse drag/touch with smooth damped rotation at ≥55fps on mid-range laptop.
6. ✅ Export GLB button produces a downloadable .glb file that passes gltf-validator without critical errors.
7. ✅ Oswald renders for all heading text; Space Mono renders for all numeric/technical text — verified by font-family computed style.
8. ✅ Zero network requests beyond Three.js CDN modules and Google Fonts CSS.
9. ✅ Wireframe toggle switches all meshes to LineSegments representation without memory leak or render freeze.
10. ✅ All rendered pixel colors fall within the five-color palette family (hue distance ≤ 15° from nearest palette anchor, accounting for lighting variation).
11. ✅ Joint-click interaction highlights articulation range with #CC4400 wireframe overlay within 200ms of click.
12. ✅ Poster frame condition met: at 1.5s post-load, all eight cells show rendered content with active orbit motion.

## Type pairing
Oswald + Space Mono
