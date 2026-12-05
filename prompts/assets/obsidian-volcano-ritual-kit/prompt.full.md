## Concept
The Obsidian Volcano Ritual Kit is a production-grade 2D game asset pack unified by a single material thesis: carved obsidian stone illuminated from below by magma glow, decorated with bone-white Mesoamerican step-fret inlays and blood-red pigment accents. The fantasy is an Aztec-horror volcanic temple — not generic medieval fantasy, not cute indie minimalism. Every one of the 16 assets must read as if chiseled from the same block of volcanic glass sitting on a cracking lava floor. The deliverable is a single-file HTML asset studio that serves as both a visual catalog and a real download portal. The studio presents a filmstrip viewer where users browse all 16 items, watch idle animations play frame-by-frame, and export individual SVGs or a combined PNG atlas. The aesthetic rejects flat-shaded placeholder art; instead, every sprite carries hard chamfered bevels, a consistent warm underlight, and geometric ritual carving patterns that create instant visual cohesion across player characters, enemies, props, VFX, and UI elements.

## Palette
Five colors define the entire pack with strict role assignments:
- **#1A0F0A** (Deep Obsidian): Primary body fill for all solid objects. The darkest value anchors every silhouette.
- **#4A3828** (Warm Slate): Mid-tone used exclusively for bevel/chamfer faces and secondary surface planes. Creates the illusion of 3D carved depth against the deep obsidian.
- **#E8DCC4** (Bone White): Ceremonial inlay color. Used for incised line details, step-fret patterns, mask features, and all UI text in the studio chrome. Maximum 2px stroke width on sprites.
- **#FF6B35** (Magma Orange): The underlight source color. Applied as a soft radial gradient beneath every sprite. Also the primary VFX particle color and ambient ember hue.
- **#C23B22** (Blood Red): Accent pigment. Used sparingly — fills inside inlay channels on the warrior's mask, hazard warning marks on trap tiles, pupil glows on enemy eyes. Never exceeds 15% of any single sprite's pixel area.

No additional colors may be introduced. Tints and shades are achieved only through opacity variations of these five hex values.

## Type
Studio chrome typography uses two typefaces loaded via Google Fonts CDN:
- **Cormorant Garamond** (weights 400, 600): Display font for the pack title, asset names in the hero viewer, and section headings. Its classical serif character evokes carved stone inscriptions without being literal.
- **IBM Plex Mono** (weight 400, 500): Technical metadata font for frame counts, sprite dimensions, file format labels, and download button text. Its monospaced precision contrasts the organic sprite art.

Type sizes: Pack title 28px, asset name 18px, metadata labels 12px, download buttons 14px. Letter-spacing on IBM Plex Mono labels: 0.05em. Line-height on Cormorant Garamond headings: 1.2.

## Layout
The studio occupies a full-viewport dark canvas (#1A0F0A background). Layout is vertical-stack centered:
1. **Header strip** (top, 60px): Pack title left-aligned in Cormorant Garamond, tag badges right-aligned in IBM Plex Mono pills.
2. **Hero viewer** (center, 200px tall): Large 128px-scaled rendering of the selected asset with its animation loop playing. Asset name below in Cormorant Garamond. Frame counter and dimension label in IBM Plex Mono beneath the name.
3. **Filmstrip row** (below hero, 96px tall): Horizontal scrollable strip showing all 16 assets as 64px thumbnails with subtle obsidian-bevel card backgrounds. Active thumbnail has a brightened magma underglow ring.
4. **Download panel** (bottom, fixed): Two buttons — "Download PNG Atlas" and "Export SVG" — styled as carved obsidian slabs with bone-white text.
5. **Ambient layer**: Ember particles rendered on a background canvas layer behind all UI elements.

All panels have 2px chamfered-corner borders using #4A3828. Background of each panel is slightly lighter than the page (#1A0F0A at 95% opacity over a #4A3828 tint).

## Motion
Three motion layers operate simultaneously:
- **Entrance:** On page load, the entire studio panel translates upward from 40px below its final position over 600ms with cubic-bezier(0.22, 1, 0.36, 1) easing. A warm #FF6B35 glow shadow (blur 30px, spread 10px) fades from 80% to 30% opacity during the rise, simulating the panel emerging from lava light.
- **Ambient:** 20–30 ember particles (circles, 2–4px radius, #FF6B35 fill at 0.3 opacity) spawn along the bottom edge and drift upward at random speeds (0.3–1.2 px/frame) with slight horizontal sine-wave drift. Particles fade out as they reach 70% viewport height. Continuous loop.
- **Interaction:** Hovering a filmstrip thumbnail increases that thumbnail's underglow intensity by 30% (opacity shift on the radial gradient) and scales the thumbnail to 1.08× over 150ms. Clicking swaps the hero view with a 200ms crossfade. Play/pause button toggles animation frame advancement.

Sprite animations run at 12fps (83ms per frame). Idle cycles loop seamlessly. VFX animations loop with a 100ms hold on the last frame before restarting.

## Pack type
2D sprite atlas / game-kit. All assets are procedurally generated via Canvas 2D API drawing commands. No external images, no sprite sheets loaded from URLs, no Three.js required. The studio is pure HTML + CSS + vanilla JavaScript with Canvas 2D context.

## Style bible
Materials: Polished obsidian stone with hard 2px chamfered bevels. Upper-left facets use #4A3828→#E8DCC4 gradient highlights. Lower-right facets remain #1A0F0A. Light: Single warm magma underlight (#FF6B35 radial gradient, 40% opacity, positioned 8px below each sprite's baseline). Top surfaces stay cool and dark. Inlay: Bone-white (#E8DCC4) geometric step-fret patterns, 1–2px strokes, following Mesoamerican glyph geometry. Silhouette: Bold and chunky — wide bases, compact forms, no thin appendages. Readable at 32px. Angular flaked-stone geometry dominates. Edges: Hard 90° and 45° angles on solid objects. Anti-aliasing permitted only on circular curves (skulls, gems, VFX particles).

## Inventory
16 total assets organized in five categories:

**Player (1 item, 10 frames):** Obsidian Warrior — 4-frame idle @64px (breathing sway, blade shift), 6-frame walk cycle @64px (stride, arm swing, cape flutter). Features carved stone chest plate, bone-white ceremonial mask with #C23B22 eye slits, obsidian macuahuitl blade.

**Enemies/Hazards (5 items, 21 frames):**
1. Flame Skull Sentinel — 4-frame internal magma pulse @64px
2. Basalt Crawler — 4-frame leg-skitter @64px
3. Lava Serpent — 6-frame body undulation @64px
4. Ember Wraith — 4-frame opacity flicker @64px
5. Trap Tile — 3-frame trigger/spike-retract sequence @64px

**Props (5 items, 10 frames):**
1. Ritual Altar — static @64px
2. Totem Pillar — static @64px
3. Bone Brazier — 4-frame flame loop @64px
4. Stone Idol — static @64px
5. Obsidian Gate — 2-frame open/close @64px

**VFX (3 items, 16 frames):**
1. Magma Burst — 6-frame radial eruption @64px
2. Spirit Trail — 4-frame wisp path @64px
3. Shield Glyph — 6-frame rotating rune @64px

**UI Plates (2 items, 2 states each):**
1. Health bar frame — obsidian slab with bone fret border (empty + full)
2. Dialog box — carved tablet with chip-mark edges

Grand total: 57 unique frames across 16 assets.

## Download
Two export mechanisms implemented in JavaScript:
1. **PNG Atlas:** A combined sprite sheet is composed on an offscreen canvas. All frames are arranged in a grid (columns = max frames per asset, rows = 16 assets). A 2px gutter separates cells. The result is converted via `toDataURL('image/png')` and offered as a downloadable blob. Filename: `obsidian-volcano-ritual-atlas.png`.
2. **SVG Export:** For each asset, the Canvas drawing commands are mirrored as SVG `<path>` and `<rect>` elements constructed programmatically. The SVG string is wrapped in a proper `<svg>` header with viewBox matching the 64×64 cell size. Offered as individual `.svg` blob downloads. Filename pattern: `obsidian-{asset-name}.svg`.

Both downloads use `URL.createObjectURL` + temporary anchor click. No server dependency.

## Viewer
Filmstrip-based horizontal browsing interface. The hero viewport displays the currently selected asset at 2× scale (128px) with its full animation loop running at 12fps. Below the hero, a horizontally scrollable filmstrip shows all 16 assets as 64px thumbnails arranged in a single row. Each thumbnail sits on a small obsidian-colored card with a 1px #4A3828 border and rounded chamfered corners (4px clip-path). The active/selected thumbnail has a pulsing #FF6B35 underglow ring (CSS box-shadow animation, 2s cycle). Clicking any thumbnail triggers a 200ms crossfade swap in the hero view. A play/pause icon button (drawn as a simple triangle/bars in #E8DCC4) sits below the hero to toggle animation. The filmstrip auto-scrolls to keep the selected item centered. Keyboard left/right arrows also navigate between assets.

## Constraints
- Single self-contained HTML file — no external dependencies except Google Fonts CDN for type
- All 16 assets drawn procedurally via Canvas 2D API — zero raster images embedded or fetched
- Every asset must visibly share: obsidian body (#1A0F0A), bevel treatment (#4A3828), and magma underlight (#FF6B35 glow)
- Silhouettes must remain readable when conceptually scaled to 32px — no sub-pixel detail reliance
- Animation must loop smoothly at 12fps with no visible jump between first and last frame
- PNG atlas download must produce a valid, openable PNG file with correct dimensions
- SVG exports must contain valid path data renderable in any browser
- No stick figures, no emoji-style simplified icons, no primitive geometric shapes (cubes, spheres) as hero representations
- No purple-glow gradients, no cream+terracotta palettes, no flat Kenney-style assets without material thesis
- Studio chrome must never use Inter, Roboto, or Arial
- Total frame count across all assets ≥ 50

## Acceptance criteria
- [ ] Page loads and renders the full studio layout within 2 seconds on a standard connection
- [ ] All 16 assets are visible in the filmstrip and individually selectable
- [ ] Each asset displays a looping animation at 12fps in the hero viewer (static assets show a subtle idle shimmer)
- [ ] Every sprite visually contains all three unifying elements: dark obsidian body, lighter bevel edges, warm orange underglow
- [ ] Ember particles animate continuously in the background at 0.3 opacity
- [ ] Entrance animation plays on load (panel rises with fading glow shadow)
- [ ] Hover on filmstrip thumbnails increases underglow brightness noticeably
- [ ] "Download PNG Atlas" button produces a valid downloadable PNG containing all sprite frames in a grid
- [ ] "Export SVG" button produces a valid downloadable SVG for the currently selected asset
- [ ] Typography uses Cormorant Garamond for headings and IBM Plex Mono for labels — no fallback to system sans-serif
- [ ] No external image files are loaded — all art is Canvas-drawn
- [ ] Color palette uses only the five specified hex values (plus opacity variants)
- [ ] Silhouettes of all 16 assets are distinct from one another and recognizable at thumbnail size
- [ ] The studio does not resemble a marketing landing page — it functions as a tool/catalog
- [ ] Zero instances of stick figures, emoji faces, or primitive cube/sphere hero designs anywhere in the pack
