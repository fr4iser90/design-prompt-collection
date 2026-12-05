Build a single-file HTML asset studio for the BRUTALIST CONCRETE MEGAWALKER pack — a cohesive 3D hero mesh family of raw-board-formed concrete mechs rendered with filmic PBR materials and authored sculptural form.

## Pack type
3D hero mesh family. Eight meshes forming one visual language: Heavy Walker (bipedal siege mech), Scout Strider (light quadruped), Artillery Pillar (stationary mortar platform), Shield Bulwark (defensive wall-anchored unit), Crane Loader (logistics/support mech), Breach Breaker (close-assault variant with reinforced fists), Signal Spire (tall comms relay mech), and Terrain Anchor (deployable fortification). Each mesh shares the same material palette, edge language, and proportional grammar.

## Style bible
Materials are raw poured concrete with visible board-form grain — horizontal plank lines imprinted into surfaces, occasional aggregate chips showing through. Steel rebar exposed at every joint connection point, rendered as ribbed cylinders with rust-orange patina (#CC4400). Hydraulic pistons use brushed dark steel (#4A4A4A) with subtle specular response. No glossy sci-fi chrome, no energy glows, no anime hardpoints. Light is overcast-diffuse with a single warm key from upper-left simulating late-afternoon sun through factory skylights. Silhouette rules: massive rectangular torso blocks, thick columnar legs with visible knee-piston assemblies, angular shoulder plates that overhang like concrete canopy slabs. Edge language is chamfered-cast — every corner shows a 2–4mm bevel where concrete would naturally round off formwork edges. Surface imperfections: hairline cracks, efflorescence streaks, small spall marks revealing darker aggregate beneath.

## Inventory
8 hero meshes (listed above), each with LOD0 geometry targeting 3k–8k triangles. Material set: 4 shared PBR materials (concrete-main, concrete-dark, rebar-steel, hydraulic-chrome). Texture atlas: 2048×2048 shared across all meshes containing baseColor, normal, roughness, and metallic maps. One ground-plane decal tile (board-form stamp pattern, 1024×1024). Total download payload: 8 GLB files + 1 shared texture atlas PNG + 1 manifest JSON.

## Download formats
Per-mesh GLB (binary glTF 2.0) with embedded materials. Shared texture atlas as standalone PNG. Manifest JSON listing mesh names, triangle counts, material assignments, and recommended camera framing distances. All generated client-side via Three.js GLTFExporter — no server required.

## Viewer UX
Kit-grid layout: eight thumbnail cards arranged in a 4×2 responsive grid. Each card shows an orbit-rendered preview of its mesh on a neutral concrete-slab pedestal. Clicking a card expands to full-viewport orbit viewer with Three.js OrbitControls. Bottom toolbar provides: Reset Camera, Toggle Wireframe, Export GLB button per mesh. Background is a soft gradient from #2B2B2B to #4A4A4A with a subtle grid floor. Poster frame at ~1.5s: the kit-grid fully loaded with all eight meshes mid-orbit, dramatic lighting catching rebar joint details, Oswald title 'MEGAWALKER' top-left, pack count badge '8 MESHES · GLB' bottom-right.

## Type pairing
Studio chrome uses Oswald (condensed geometric sans) for headings, mesh names, and UI labels — weight 500–700. Space Mono for technical metadata: triangle counts, file sizes, coordinate readouts, manifest data. Both loaded from Google Fonts CDN.

## Motion
Entrance: staggered fade-in of grid cards left-to-right, top-to-bottom, 80ms delay between cards. Each card's preview begins orbiting once visible. Ambient: continuous slow orbit (0.3 rad/s) on all previews; expanded view allows manual orbit. Interaction: clicking a joint area on the expanded mesh highlights the articulation range with a semi-transparent wireframe overlay in #CC4400. Double-click resets orbit to default angle.

## Constraints
Single HTML file. Three.js r160+ via CDN (importmap or ES module). GLTFExporter from Three.js addons CDN. No external model files — all geometry procedurally constructed via BufferGeometry with vertex-level detail. No Blender, Godot, or external asset CDNs. Canvas must fill viewport responsively. Minimum viable polygon detail: knee pistons must show 6-sided cylinder cross-section minimum; rebar ribs must be visible at default zoom. Color palette strictly limited to the five declared hex values plus derived tints/shades. No purple gradients, no glassmorphism, no rounded-corner SaaS chrome.

## Acceptance criteria
1. Page loads and renders eight distinct procedural 3D meshes without console errors.
2. Each mesh is visually distinguishable by silhouette alone at thumbnail size (120px).
3. Concrete material shows board-form grain via normal map or vertex displacement — not flat gray.
4. Rebar elements are visible at joint connections with rust-orange color differentiation.
5. Orbit controls function smoothly at 60fps on mid-range hardware.
6. GLB export produces a valid binary file downloadable via browser.
7. Typography renders correctly: Oswald for labels, Space Mono for metadata.
8. No external image/model dependencies beyond Three.js CDN.
9. Wireframe toggle reveals topology without breaking render loop.
10. Color output stays within declared palette — no stray hues.
