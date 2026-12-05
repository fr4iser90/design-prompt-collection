**Lacquered Samurai Armor — 3D Hero Mesh Family Asset Studio**

Build a single-file HTML asset studio page for a production-grade 3D armor piece family called **KURO-URA LACQUERED ARMOR**. The page functions as both a visual showcase and a real download hub. Every mesh is authored procedurally via Three.js geometry construction — no external model files, no placeholder primitives presented as finished art.

## Pack type
This is a **3D hero mesh family**: twelve distinct armor components forming a complete samurai cuirass set. Each piece is an authored form with filmic PBR materials — not cubes, not spheres, not primitive stand-ins. The family reads as a cohesive historical craft object translated into game-ready assets.

## Style bible
Materials are layered urushi lacquer achieved through clearcoat PBR: a deep red-black base (#1A0000 to #8B0000 gradient across curved surfaces simulating depth of lacquer pooling), topped with high-gloss clearcoat (roughness 0.05, clearcoat 1.0). Gold-leaf kintsugi seams trace crack lines in metallic gold (#DAA520, metalness 1.0, roughness 0.25) with subtle emission pulse. Edge language is organic yet precise — plate boundaries follow historical ō-yoroi construction with laced rivets (odoshi) rendered as small hemispherical studs along edges. Silhouette rules: every piece must read clearly at thumbnail size (128px render); no floating disconnected geometry; overlapping plates create shadow-catching depth. Light setup: three-point warm key (temperature 3200K tinted toward amber), cool fill from below-left, rim light from behind-right to catch lacquer specular highlights. Background: dark neutral gradient (#2F2F2F to #1A0000) so the red-black-gold palette dominates.

## Inventory (12 pieces)
1. **Kabuto** (helmet dome) — riveted bowl with maedate crest mount
2. **Menpō** (face guard) — half-mask with moustache guard ridge
3. **Do** (chest cuirass) — laminated horizontal plate sections
4. **Sode-L** (left shoulder guard) — curved lamellar plates
5. **Sode-R** (right shoulder guard) — mirrored variant
6. **Kusazuri** (skirt tassets) — four hanging lamellar panels
7. **Kote-L** (left arm guard) — splinted forearm plate
8. **Kote-R** (right arm guard) — mirrored variant
9. **Haidate** (thigh guard) — rectangular lamellar panel
10. **Suneate-L** (left shin guard) — curved greave
11. **Suneate-R** (right shin guard) — mirrored variant
12. **Tassel cluster** — ornamental silk cord knot (color accent piece)

Each piece has two material states: **pristine** (uniform lacquer, minimal kintsugi) and **battle-damaged** (visible cracks filled with gold repair lines, edge chipping revealing wood substrate beneath).

## Download formats
Users can export individual pieces or the full pack as:
- **GLB** (binary glTF) — primary format for engine import
- **OBJ + MTL** — universal fallback
- **PNG sprite sheet** — orthographic renders at 512×512 per piece on transparent background, composited into a labeled atlas grid

Download triggers actual file generation via Blob URLs. No server dependency.

## Viewer UX
The page uses a **kit-grid layout**: 4×3 grid of viewport cells, each containing one armor piece rendered in its own mini-canvas with orbit controls. A master orbit camera occupies the top 40% of the viewport showing all pieces assembled in exploded formation. Clicking any grid cell zooms that piece to fill the master viewport for detailed inspection. An "Assemble" button triggers the entrance animation (plates sliding together over 1.2s). A "Damage Toggle" switches all pieces simultaneously between pristine and battle-damaged states. Each grid cell has a download icon that exports that single piece. A global "Download All" button exports the complete GLB pack.

Poster frame at ~1.5s: the exploded assembly mid-animation with gold kintsugi seams glowing, pieces suspended in their approach vectors against the dark gradient — immediately communicates the pack's content and quality.

## Type pairing
Studio chrome uses **Noto Serif JP** for headings (evoking Japanese typographic tradition without being decorative) and **Source Han Sans** for UI labels, counts, and download buttons. Sizes: heading 1.5rem, subhead 1rem, label 0.75rem. Color: #F5F0E8 on dark backgrounds.

## Motion
- **Entrance**: On load, pieces begin in exploded positions (offset along their assembly normals by 2–4 units). Over 1.2s they ease into final assembled position using cubic-bezier(0.22, 1, 0.36, 1). At convergence, a brief white specular flash (clearcoat spike to 1.5 then decay over 0.3s) simulates wet lacquer catching light.
- **Ambient**: Gold kintsugi seam emission pulses sinusoidally at 0.3Hz (period ~3.3s), amplitude ±0.15 emissive intensity. Subtle enough to be noticed peripherally.
- **Interaction**: Hovering a grid cell lifts it 2px with a soft drop-shadow bloom. Clicking toggles damage state with a 0.4s crossfade between material sets. Orbit controls use damped rotation (damping factor 0.05) for weighty feel.

## Constraints
- Single HTML file, no external dependencies except Three.js CDN (r160+) and OrbitControls
- All geometry constructed procedurally — BufferGeometry with authored vertex positions or CSG-style combinations
- No stick figures, no emoji, no primitive cubes/spheres as hero meshes
- No purple-glow SaaS chrome, no cream+terracotta palette
- Must run at 60fps on mid-range hardware with 12 simultaneous renders
- Total triangle count per piece: 2,000–8,000 triangles (game-ready budget)
- GLB export must include material properties (PBR metallic-roughness)
- PNG export uses WebGLRenderer with alpha: true for transparency

## Acceptance criteria
- [ ] 12 distinct armor pieces visible in kit-grid, each individually orbitable
- [ ] Master viewport shows assembled/exploded formation with assemble animation
- [ ] Entrance animation completes within 1.2s with visible gloss flash
- [ ] Kintsugi gold seams animate with 0.3Hz pulse
- [ ] Damage toggle switches all pieces between two material states
- [ ] GLB download produces valid binary glTF file with embedded materials
- [ ] PNG download produces 512×512 transparent-background render per piece
- [ ] No placeholder primitives (cubes, spheres, cylinders) visible as final forms
- [ ] Palette matches specified hex values; no purple, no terracotta
- [ ] Typography uses Noto Serif JP + Source Han Sans only
- [ ] Page loads and renders within 3 seconds on broadband
- [ ] Poster frame at 1.5s shows exploded assembly with glowing seams
