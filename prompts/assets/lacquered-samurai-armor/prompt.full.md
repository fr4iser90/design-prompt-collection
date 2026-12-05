## Concept
A production-quality 3D hero mesh family asset studio showcasing twelve lacquered samurai armor components. The fantasy is grounded in historical Japanese armor craft — urushi lacquer layering, gold-leaf kintsugi repair aesthetics, and authentic ō-yoroi construction logic. This is NOT a fantasy-rpg cliché with pointless spikes; it is material-honest craft translated into game-ready digital assets. The studio page serves dual purpose: visual portfolio piece demonstrating PBR material skill AND functional download hub for RPG character builders who need modular armor parts.

## Pack type
3D hero mesh family — twelve authored armor components forming a complete samurai cuirass set. Each piece is a distinct game-ready mesh with filmic PBR materials. Not a tileset, not sprites, not a game-kit with enemies/UI/VFX — this is a focused armor piece family for character customization systems.

## Style bible
**Materials**: Layered urushi lacquer via clearcoat PBR. Base color transitions from #1A0000 (deep black-red in recesses) to #8B0000 (oxblood red on raised curves where lacquer pools thinner). Clearcoat layer: roughness 0.05, clearcoatRoughness 0.02, clearcoat strength 1.0 — achieving the wet-deep-gloss look of polished urushi. Gold-leaf kintsugi: metallic #DAA520, metalness 1.0, roughness 0.25, emissive map tracing crack paths. Wood substrate (visible in damaged state): #2F2F2F desaturated brown-grey, roughness 0.85, no clearcoat.

**Edge language**: Organic curves following historical plate construction. Lacing holes (odoshi) as small circular indentations along edges. Rivets as tiny hemispheres (#DAA520 metallic). No sharp industrial edges — everything suggests hand-crafted curvature.

**Silhouette rules**: Each piece reads clearly at 128px thumbnail. Overlapping lamellae create depth shadows. No floating vertices or disconnected geometry. Mirrored pairs (sode, kote, suneate) share identical topology with X-flip.

**Lighting**: Three-point setup. Key: warm amber (3200K equivalent, directional, upper-right-front). Fill: cool blue-grey (upper-left, 40% intensity). Rim: strong white (behind, catches lacquer specular). Environment: subtle HDRI-like ambient from dark gradient sky.

## Inventory
| # | Piece | Triangles | Notes |
|---|-------|-----------|-------|
| 1 | Kabuto (helmet) | 5,200 | Riveted bowl, crest mount point |
| 2 | Menpō (face mask) | 3,800 | Half-face, moustache ridge |
| 3 | Dō (cuirass) | 7,100 | Horizontal lamellar bands |
| 4 | Sode-L (shoulder) | 4,400 | Curved hanging plates |
| 5 | Sode-R (shoulder) | 4,400 | Mirror of #4 |
| 6 | Kusazuri (tassets) | 6,200 | Four-panel skirt |
| 7 | Kote-L (arm) | 3,100 | Splinted forearm |
| 8 | Kote-R (arm) | 3,100 | Mirror of #7 |
| 9 | Haidate (thigh) | 2,800 | Rectangular panel |
| 10 | Suneate-L (shin) | 2,600 | Curved greave |
| 11 | Suneate-R (shin) | 2,600 | Mirror of #10 |
| 12 | Tassel cluster | 1,900 | Decorative cord knot |

Total pack: ~47,200 triangles. Two material states per piece (pristine + battle-damaged with gold kintsugi repair).

## Download
- **GLB** (primary): Binary glTF 2.0 with embedded PBR materials, proper node hierarchy, named meshes. Generated via THREE.GLTFExporter to Blob URL.
- **OBJ + MTL**: Wavefront format with material library describing basic diffuse/metalness/roughness. For software that doesn't support glTF.
- **PNG Atlas**: Orthographic renders at 512×512 per piece on transparent background. Arranged in 4×3 labeled grid. Composited via offscreen canvas.

All downloads trigger client-side Blob generation — zero server dependency.

## Viewer
**Layout**: Split viewport. Top 40% = master 3D scene showing all pieces in exploded/assembled formation with full orbit controls. Bottom 60% = 4×3 kit-grid of individual piece viewports, each with independent orbit. Clicking a grid cell promotes that piece to the master viewport for detailed inspection. Grid cells show piece name, triangle count, and download icon.

**Controls**: "Assemble/Explode" toggle button. "Damage Toggle" switch (pristine ↔ battle-damaged). "Download All" button. Per-piece download icons on grid cells.

**Poster frame @1.5s**: Mid-assembly animation — pieces suspended in approach vectors, gold seams glowing at peak pulse, lacquer surfaces catching rim light. Immediately communicates: 3D armor pack, high material quality, interactive viewer.

## Motion
- **Entrance** (1.2s): Pieces start at exploded offsets (2–4 units along assembly normal). Ease to final position via cubic-bezier(0.22, 1, 0.36, 1). Convergence triggers clearcoat spike (1.0 → 1.5 → 1.0 over 0.3s) simulating wet lacquer flash.
- **Ambient** (continuous): Gold kintsugi emissive pulses at 0.3Hz, amplitude ±0.15. Barely perceptible peripherally but adds life.
- **Interaction**: Grid cell hover = 2px lift + shadow bloom. Click = damage state crossfade (0.4s). Orbit = damped rotation (factor 0.05) for physical weight feeling.

## Palette
| Role | Hex | Usage |
|------|-----|-------|
| Deep ground | #1A0000 | Background gradient, lacquer recesses |
| Lacquer body | #8B0000 | Primary armor surface color |
| Gold leaf | #DAA520 | Kintsugi seams, rivets, accents |
| Paper white | #F5F0E8 | Typography, UI text |
| Charcoal | #2F2F2F | Secondary background, wood substrate |

No other colors permitted. No purple, no teal, no terracotta, no neon.

## Type
**Display**: Noto Serif JP — headings, pack title, piece names. Weight 600. Evokes Japanese editorial typography.
**Body/UI**: Source Han Sans — labels, counts, buttons, descriptions. Weight 400/500. Clean sans-serif for functional chrome.
Never Inter, Roboto, or Arial. Sizes: h1 1.5rem, h2 1rem, label 0.75rem, caption 0.65rem.

## Layout
Full-viewport dark page. Header bar (60px) with pack title left, download-all right. Master viewport (40vh) centered. Kit-grid (remaining space) with 4 columns × 3 rows of equal cells. Each cell: mini-canvas + info overlay (name, tri-count, download icon). Responsive: collapses to 2-column grid below 900px.

## Constraints
- Single HTML file. Dependencies: Three.js r160+ CDN, OrbitControls, GLTFExporter (CDN)
- ALL geometry procedural — BufferGeometry with authored vertices or parametric construction
- NO external model files, NO texture image files, NO asset CDNs of finished art
- NO placeholder primitives (cubes, spheres, capsules) presented as final hero forms
- NO stick figures, emoji kits, or "simple shapes" packs
- 60fps target with 12 simultaneous Three.js renderers (use shared renderer with scissor test if needed)
- Triangle budget: 2,000–8,000 per piece
- GLB export must preserve PBR material assignments
- PNG export requires alpha channel (transparent background)
- No server calls, no fetch requests for assets

## Acceptance criteria
- [ ] Twelve distinct armor pieces rendered in kit-grid, each individually orbitable
- [ ] Master viewport displays assembled or exploded formation
- [ ] Assemble animation runs smoothly within 1.2s with visible gloss flash at convergence
- [ ] Gold kintsugi seams pulse visibly at approximately 0.3Hz
- [ ] Damage toggle switches ALL pieces between pristine and battle-damaged states
- [ ] Battle-damaged state shows visible gold repair lines and substrate exposure
- [ ] GLB download produces a valid .glb file openable in any glTF viewer
- [ ] PNG download produces 512×512 image with transparent background per piece
- [ ] Zero placeholder primitives visible — all forms are authored armor shapes
- [ ] Color palette strictly uses the five specified hex values
- [ ] Typography renders in Noto Serif JP (headings) and Source Han Sans (UI)
- [ ] Page achieves first meaningful render within 3 seconds on standard broadband
- [ ] Poster frame at 1.5s shows exploded assembly mid-animation with glowing gold seams
- [ ] No marketing landing page elements — this is a tool/studio, not a sales pitch
- [ ] Responsive layout adapts below 900px viewport width
