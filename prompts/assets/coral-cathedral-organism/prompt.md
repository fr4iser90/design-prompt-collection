**CORAL CATHDERAL ORGANISM — 3D Hero Mesh Family Asset Studio**

Build a single-file HTML asset studio that presents a production-grade pack of authored 3D coral-cathedral structures. This is NOT a landing page, NOT a game loop — it is a downloadable asset viewer where users orbit, inspect, and export meshes.

---

## Pack Title & Fantasy

**REEFBUILD ARCHITECTURAL CO — Coral Cathedral Organism Pack.** These are massive bio-architectural forms that read simultaneously as Gothic-inspired cathedral massing (vaults, buttresses, nave-like chambers) AND as living coral colonies. The fantasy: an architect who grows buildings from engineered reef organisms.

---

## Pack Type

3D hero mesh family — authored form with filmic PBR materials. Every mesh must demonstrate deliberate silhouette design readable at thumbnail scale. No primitive cubes, no placeholder spheres, no stick figures. Each piece is a sculptural object with material honesty.

---

## Style Bible

- **Materials:** Calcareous limestone base (#F5E6D3 warm bone), iron-rich erosion staining (#E8756A salmon-coral), active polyp bioluminescence (#00BFA6 cyan-teal emissive), deep substrate shadow (#2C1810 dark earth), highlight calcium bloom (#FFF8F0 chalk white).
- **Edge language:** Organic but intentional — edges follow growth logic (branching bifurcation at ~32° angles), never random noise. Silhouette must be readable as architecture even at 128px thumbnail.
- **Light:** Single dramatic key light from upper-left (warm 3200K equivalent), cool fill from below-right simulating underwater bounce. Rim light on bioluminescent polyp tips only.
- **Surface detail:** Layered erosion strata visible as horizontal banding; micro-pitting on weathered surfaces; smooth calcified flow on newer growth areas.
- **Silhouette rules:** Each mesh must have a distinct architectural typology — vault, tower, bridge, foundation, spire — recognizable without texture.

---

## Inventory (9 pieces)

1. **Nave Vault** — primary cathedral-scale arched structure, tallest piece (~3 units)
2. **Buttress Cluster** — 3-piece flying support formation
3. **Spire Colony** — tall branching tower with polyp crown
4. **Foundation Plate** — wide base with root-analog anchoring tendrils
5. **Water Channel Bridge** — spanning arch with internal flow channels visible
6. **Polyp Crown Fragment** — detailed bioluminescent tip cluster (close-up study piece)
7. **Erosion Cross-Section** — half-cut specimen showing internal skeleton lattice
8. **Juvenile Sprig** — small growth-stage variant for kit completeness
9. **Symbiotic Node** — organic connector piece linking two structures

All 9 share ONE visual language: same material palette, same edge logic, same surface treatment density.

---

## Download Formats

Users receive:
- **GLB** — full binary glTF with embedded PBR materials (primary format)
- **PNG Atlas** — 2048×2048 contact sheet of all 9 pieces rendered on neutral gray
- **SVG Silhouettes** — vector outline set for UI/icon use

Download buttons trigger client-side file generation via Three.js GLTFExporter and Canvas rendering.

---

## Viewer UX

- **Layout:** Full-viewport Three.js canvas with floating control panel (right side). Bottom strip shows filmstrip thumbnails of all 9 pieces.
- **Orbit:** OrbitControls with damping, auto-rotate toggle, zoom limits (min 2, max 15 units).
- **Clip Plane:** Vertical slider (0–100%) drives a THREE.Plane clipping the active mesh to reveal internal geometry. Internal faces use wireframe overlay in #00BFA6.
- **Filmstrip:** Horizontal scrollable row at bottom, each thumbnail 80×80px, click to swap active mesh with grow-in transition.
- **Poster frame @1.5s:** All 9 pieces arranged in 3×3 grid, camera at 45° elevated angle, bioluminescence pulsing at peak brightness, clip plane at 50% on center piece.
- **Info panel:** Shows piece name, polygon count, dimensions, material notes.

---

## Technical Constraints

- Stack: Three.js via CDN (r160+), GLTFExporter from Three.js examples CDN
- NO external model files, NO downloaded assets, NO Blender/Godot dependency
- All geometry generated procedurally or via code-authored BufferGeometry
- Materials: MeshStandardMaterial or MeshPhysicalMaterial with roughness/metalness maps generated via canvas textures
- Bioluminescence via emissive map with animated intensity
- Clip plane via renderer.clippingPlanes
- Single HTML file, no build step
- Performance target: 60fps with all 9 meshes loaded (use LOD or instancing if needed)
- Responsive: works at 1024px+ viewport width

---

## Studio Chrome

- Background: deep ocean gradient (#2C1810 → #1a0f0a radial)
- Panel glass: frosted dark with 8% opacity white border
- Typography: Playfair Display SC for piece names and headers, Source Sans 3 for body/labels
- Buttons: subtle coral-edge glow on hover (#E8756A box-shadow)
- Loading state: wireframe preview builds piece-by-piece

---

## Acceptance Criteria

1. All 9 meshes render with distinct architectural silhouettes (no two look identical)
2. Orbit controls work smoothly with damping
3. Clip plane slider reveals internal geometry without z-fighting
4. GLB download produces valid file openable in any glTF viewer
5. PNG atlas renders all 9 pieces in labeled grid
6. Bioluminescent emission animates visibly on polyp surfaces
7. Filmstrip navigation swaps meshes correctly
8. Poster frame achievable at 1.5s mark
9. No primitive shapes visible as hero content
10. Single file, no external dependencies beyond Three.js CDN
