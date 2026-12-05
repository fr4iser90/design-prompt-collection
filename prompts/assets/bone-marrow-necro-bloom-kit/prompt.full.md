## Concept
Bone Marrow Necro-Bloom Kit is a production-grade 2D game kit built around a singular thesis: every asset shares a bone-texture base layer and mycelium-lacing vocabulary, unified across a three-phase growth system from bare skeleton to full bioluminescent overgrowth. The pack targets dark-fantasy indie projects needing a cohesive visual language for characters, hazards, props, UI, and VFX. The studio page serves as both a live viewer and a real download portal — users inspect any asset at multiple scales, scrub through growth phases, and export production-ready sprite sheets.

## Pack type
2D sprite atlas / game-kit. All 14 assets rendered procedurally on Canvas2D at 64×64 native resolution. Three growth phases per asset yield 42 total frames. Downloadable as PNG atlas sheet, individual SVG reconstructions, and JSON manifest.

## Style bible
Materials: aged ivory bone with parallel striation strokes (#D4A574 lit, #8B6F47 shadow); wet loam substrate (#2B1B0E void, #5C3A1E mid-earth); bioluminescent sap glow (#7FFF00 emissive). Edge language: bone = crisp jagged fracture micro-lines; organic growth = soft translucent edges with subsurface glow bleed onto bone. Light: single top-left key at 45°, emissive pools from bioluminescent elements. Silhouette: skeletal structure anchors hard readable shape at 32px; vegetation adds mass without occluding bone read. Texture: bone striations via thin parallel strokes at 0.15–0.4 opacity; fungal surfaces use stipple-dot clusters; mycelium lacing = thin branching filaments in pale green-white appearing on ALL assets as unifying thread. Hex roles: #2B1B0E deepest shadow/background; #5C3A1E mid-tone earth/bark; #8B6F47 bone shadow/weathered; #7FFF00 bioluminescent accent/active growth; #D4A574 bone highlight/lit surface.

## Inventory
14 items total:
- Player (3 frames): Skeleton Warrior idle, walk-A, attack-strike
- Enemies/Hazards (4): Bone Crawler skitter, Spore Burst mine, Thorn Whip tendril, Fungal Colossus stomp
- Props (4): Ribcage Archway, Femur Sword, Skull Lantern, Root Throne
- UI plates (2): Health Bar bone-carved frame, Inventory Slot moss-bordered plate
- VFX (1): Necro-Bloom burst (3 sub-frames as one slot)
Each item × 3 growth phases (bare bone / partial overgrowth / full necro-bloom) = 42 render cells.

## Download
PNG sprite-sheet atlas (grid layout, 64×64 per cell, all 42 frames). Individual SVG per asset at Phase 2 (vector path reconstruction). JSON manifest with frame index → asset name → phase → category mapping. Downloads triggered via Blob URL, no server required.

## Viewer
Filmstrip viewer: horizontal scrollable strip, sprites at 128px (2× native), labeled in JetBrains Mono below each. Growth-phase slider (input range 0–1, step 0.01) above filmstrip morphs all sprites via alpha crossfade between phase frames. Detail panel below shows selected sprite at 256px with name, phase value, category badge. Grid toggle switches to 4-column kit grid. Export buttons for PNG atlas and SVG. Poster frame @1.5s: grid view, slider at 0.7, entrance animation complete, all 14 sprites visible.

## Palette
Five-color constrained palette: #2B1B0E (void/shadow), #5C3A1E (earth mid), #8B6F47 (bone shadow), #7FFF00 (biolum accent), #D4A574 (bone highlight). Background of studio chrome: #2B1B0E with subtle noise grain. Panel borders: #5C3A1E with 1px inner stroke of #8B6F47. Active/hover states use #7FFF00 at 30% opacity glow.

## Type
Playfair Display SC for all display/headings (pack title, section headers, asset category labels). JetBrains Mono for all data/UI text (frame counts, filenames, slider values, metadata, export button labels). Both loaded from Google Fonts CDN. Minimum heading size 18px, body/data text 13px.

## Layout
Full-viewport dark canvas. Top bar: pack title left-aligned, growth slider centered, grid/filmstrip toggle right. Main area: filmstrip or grid of sprites. Bottom: detail panel (selected sprite large + metadata). Right sidebar: export buttons stacked vertically. Responsive: min-width 960px, graceful degradation to 768px with 3-column grid.

## Motion
Entrance (1.2s): procedural mycelium bezier tendrils animate from panel edges toward center, branching and connecting to each sprite position. Sprites fade in staggered 80ms along tendril endpoints. Ambient: bioluminescent glow overlay pulses opacity 0.4→1.0 on 2.4s sine cycle, phase-offset per sprite index × 0.3s. Interaction: slider drag re-renders sprites in real-time with interpolated alpha between phase 0/1/2 frames. Hover on sprite: 2px #7FFF00 outline glow appears, cursor changes to pointer.

## Constraints
Single HTML file, no build tools, no external image files, no asset CDNs. All sprites drawn via Canvas2D API procedurally. No stick figures — anatomical bone detail required (skull orbits, rib arches, joint knobs, femur shafts). No emoji-style minimalism. No primitive geometric placeholders (no plain circles/squares as sprites). No purple-glow SaaS chrome. No cream+terracotta clichés. Every sprite must show bone striation texture AND at least one mycelium filament even at Phase 0. Works in Chrome/Firefox/Safari modern versions. Canvas viewport minimum 1024×768 usable area. No Three.js dependency needed.

## Acceptance criteria
- [ ] Page loads and renders all 14 assets visible within 2 seconds
- [ ] Growth slider moves continuously 0→1 and all sprites visibly morph between bone-only and full bloom states
- [ ] At Phase 0, every sprite still shows bone striation texture and at least one mycelium filament
- [ ] At Phase 2, every sprite shows #7FFF00 bioluminescent glow with pulsing ambient animation
- [ ] Filmstrip scrolls horizontally and displays all 14 items with JetBrains Mono labels
- [ ] Grid toggle arranges assets in 4-column layout
- [ ] Clicking a sprite shows it enlarged to 256px in detail panel with correct metadata
- [ ] PNG atlas download produces a valid image containing all 42 frames in grid layout
- [ ] SVG download produces valid .svg file for selected asset
- [ ] Entrance animation plays mycelium tendrils connecting sprites on first load
- [ ] No external image files referenced; all art is Canvas2D procedural
- [ ] Type pairing uses Playfair Display SC for headings and JetBrains Mono for data text
- [ ] Five hex colors used consistently: #2B1B0E, #5C3A1E, #8B6F47, #7FFF00, #D4A574
- [ ] No stick figures, no emoji faces, no primitive cube/sphere placeholders anywhere
- [ ] Single HTML file runs without server or build step
