Build a single-file HTML Asset Studio for the **Ossuary Bone Covenant** — a cohesive dark-fantasy game kit rendered entirely via Canvas 2D (no external art CDNs). The studio is a production-grade pack viewer with real downloads.

## Pack Title & Fantasy

**Ossuary Bone Covenant.** A unified skeletal material system where bone is not white but layered: ivory cortex (#F2E6D0), amber dentin midtones (#C4A35A), ash-grey weathered edges (#3D2B1F), and deep marrow luminescence bleeding through fractures (#8B1A1A). Every asset shares this palette and bevel language.

## Pack Type

Game-kit (2D sprites + tileset elements + UI plates + VFX frames) — one cohesive visual language across all categories.

## Style Bible

- **Material honesty:** Bone surfaces use three-tone shading per limb segment — highlight on the light-facing cortical edge, midtone body, and a 1px ash-dark contour line. No flat fills.
- **Edge language:** All silhouettes carry a 1–2px beveled border simulating chipped calcite — irregular, not smooth. Use noise-offset path points along outlines.
- **Light model:** Single top-left key light implied via consistent highlight placement. Marrow-glow acts as a secondary emissive source visible only through cracks/joints.
- **Silhouette rules:** Readable at 32×32 minimum. Skull shapes must read as skulls; femurs must read as femurs. No abstraction below recognizable anatomy.
- **Hex roles:** #F2E6D0 = bone highlight/cortex, #C4A35A = bone midtone/dentin, #3D2B1F = outline/weathering, #8B1A1A = marrow glow/emissive cracks, #1A0F0A = background/shadow fill.

## Inventory (14 items)

**Player (1):** Skeleton Warrior — idle pose sheet, 4 frames @ 64×64px showing breathing/marrow-pulse cycle.

**Enemies/Hazards (5):**
1. Crypt Crawler — low skeletal spider, 2-frame skitter @ 48×48
2. Bone Sentinel — tall stacked-skull golem, 3-frame stomp @ 64×96
3. Marrow Wraith — translucent ribcage spirit, 2-frame drift @ 48×64
4. Femur Projectile — spinning bone shard, 4-frame rotation @ 32×32
5. Ossuary Trap — jaw-snare floor mechanism, 3-frame open/snap/close @ 48×48

**Props (4):**
1. Ribcage Arch — environmental doorway prop @ 64×96
2. Skull Lantern — glowing cranium on chain @ 32×48
3. Bone Throne — cracked seat of vertebrae @ 64×64
4. Crypt Wall Tile — 32×32 seamless tileset piece with mortar-line detail

**UI Plates (2):**
1. Health Bar Frame — bone-carved bezel with marrow-fill channel @ 128×32
2. Rune Dialog Plate — inscribed calcite tablet @ 192×96

**VFX (2):**
1. Necrotic Burst — 6-frame radial marrow explosion @ 64×64
2. Bone Dust Trail — 4-frame particle wake @ 48×24

All sprites drawn procedurally on Canvas 2D using paths, gradients, and noise functions. Each frame is authored as a draw function that accepts (ctx, x, y, scale).

## Download Formats

- **PNG Atlas:** All frames packed into a single sprite-sheet PNG (power-of-two canvas, e.g. 512×512) with a JSON manifest providing UV coords per frame.
- **SVG Export:** Each unique asset shape exported as a standalone SVG with layered groups (cortex, dentin, outline, glow).
- **CSS Sprite Sheet:** Pre-built CSS class definitions for the atlas.

Download buttons trigger actual Blob-based file generation and save-to-disk.

## Viewer UX

- **Filmstrip layout:** Horizontal scrollable strip grouped by category tabs (Player | Enemies | Props | UI | VFX).
- **Each cell** shows the asset at 4× zoom on a dark parchment background (#1A0F0A) with subtle grid overlay.
- **Animation playback:** Click any multi-frame asset to cycle its frames at 8fps.
- **Hover interaction:** Periosteum peel-back effect — outer layer fades to 40% opacity revealing an inner cross-section rendering (denser bone texture lines).
- **Poster frame @ ~1.5s:** Full grid view showing all 14 assets arranged in their category rows with the title "OSSUARY BONE COVENANT" in Cinzel Decorative above, marrow-glow pulsing on the hero skeleton.
- **Entrance animation:** Assets slide up from bottom with 80ms stagger, dust particles rising, micro-bounce settle.
- **Ambient loop:** Marrow-glow channels pulse at 1.2s sine-wave interval across all assets simultaneously.

## Type Pairing (Studio Chrome)

- **Display:** Cinzel Decorative (Google Fonts) — used for pack title, category headers, section labels.
- **Body/Mono:** IBM Plex Mono — used for frame counts, dimensions, download specs, technical annotations.

## Hard Constraints

- Single HTML file. No external image/font files beyond Google Fonts CDN link.
- All sprites drawn via Canvas 2D API — no <img> tags, no base64 blobs of pre-made art.
- Silhouettes must be readable at 32×32px native size.
- Minimum 14 distinct assets as inventoried above.
- Color palette strictly limited to the five hex values defined.
- No stick figures, no emoji-style simplification, no primitive geometric placeholders.
- Download buttons must produce real downloadable files (Blob URLs).
- Responsive: viewer works at viewport widths 768px–1920px.

## Acceptance Criteria

1. Page loads and renders all 14 assets without console errors.
2. Each asset is visibly distinct, uses the bone-material palette, and reads at 32px.
3. Filmstrip viewer scrolls horizontally and switches between category tabs.
4. Clicking a multi-frame asset animates its frames.
5. Hover triggers periosteum peel-back visual change.
6. PNG Atlas download produces a valid .png file containing all frames.
7. SVG download produces valid .svg markup for selected asset.
8. Entrance animation plays on load with staggered timing.
9. Marrow-glow ambient pulse is visible and loops continuously.
10. Typography uses Cinzel Decorative for display and IBM Plex Mono for technical text.
11. No colors outside the defined palette appear on assets.
12. Poster state at 1.5s shows complete grid with title and active glow.
