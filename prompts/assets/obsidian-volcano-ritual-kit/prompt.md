# Obsidian Volcano Ritual Kit — Production Asset Studio

## Pack Title / Fantasy
**OBSIDIAN VOLCANO RITUAL KIT** — a cohesive 2D game asset pack built on the visual language of volcanic obsidian carved with ceremonial Aztec-horror motifs. Every sprite shares the same material thesis: dark polished stone surfaces with sharp chiseled bevels catching warm magma underlight, accented by bone-white ritual inlay lines and blood-red pigment traces.

## Pack Type
2D sprite atlas / game-kit. Single-file HTML asset studio rendered entirely via Canvas 2D API. No external art CDNs. All sprites are procedurally drawn at production resolution (64×64 px base cell) and presented in a filmstrip viewer with real frame-by-frame idle animation playback.

## Style Bible
- **Material:** Polished obsidian primary surface (#1A0F0A deep black-brown body, #4A3828 mid-tone for bevel faces). Bevel edges are 2px hard chamfers with a lighter top-edge highlight (#4A3828 → #E8DCC4 gradient on upper-left facets).
- **Accent materials:** Bone-white ceremonial inlay (#E8DCC4) traced as 1–2px incised lines into obsidian surfaces following geometric Mesoamerican step-fret patterns. Blood-red pigment fill (#C23B22) used sparingly inside inlay channels.
- **Light model:** Warm magma underlight — a soft radial glow (#FF6B35 at 40% opacity) emanates from below every sprite, casting upward rim-light on lower bevel edges. Top surfaces remain cool/dark. This single light rule unifies all 16 items.
- **Silhouette rules:** Bold, readable at 32px. No thin protrusions. Chunky proportions (wide bases, compact torsos). Sharp angular forms echoing flaked-stone geometry. Rounded organic shapes are forbidden except for VFX particles.
- **Edge language:** Hard 90°/45° chamfered edges on all solid objects. Anti-aliasing only on curves. Pixel-crisp rendering — no blur filters on sprite bodies.
- **Hex roles:** #1A0F0A = primary body fill, #4A3828 = bevel/mid-tone, #E8DCC4 = inlay highlights + UI text, #FF6B35 = magma glow + VFX, #C23B22 = blood accent + hazard indicators.

## Inventory (16 items)
**Player (1):** Obsidian Warrior — idle cycle 4 frames @64px, walk cycle 6 frames @64px. Carved stone armor plates, bone-white face mask with red-pigment eye slits, obsidian blade prop held low.
**Enemies/Hazards (5):**
1. Flame Skull Sentinel — floating obsidian skull with internal magma glow, 4-frame pulse cycle @64px
2. Basalt Crawler — spider-like stone creature, 4-frame skitter @64px
3. Lava Serpent — segmented stone snake, 6-frame undulation @64px
4. Ember Wraith — translucent smoke-sprite with obsidian core, 4-frame flicker @64px
5. Trap Tile — pressure plate with hidden spike mechanism, 3-frame trigger sequence @64px
**Props (5):**
1. Ritual Altar — stepped obsidian platform with blood channel, static @64px
2. Totem Pillar — carved column with glowing eye socket, static @64px
3. Bone Brazier — skull-topped fire bowl with animated flame, 4-frame loop @64px
4. Stone Idol — seated figure with gemstone eyes, static @64px
5. Obsidian Gate — double-door portal with step-fret carvings, 2-frame open/close @64px
**VFX (3):**
1. Magma Burst — radial eruption spray, 6-frame @64px
2. Spirit Trail — bone-white wisp path, 4-frame @64px
3. Shield Glyph — rotating obsidian rune circle, 6-frame @64px
**UI Plate (2):**
1. Health bar frame — obsidian slab with bone fret border, empty/fill states
2. Dialog box — carved tablet with chip-mark texture edge

Total: 1 Player + 5 Enemies + 5 Props + 3 VFX + 2 UI = 16 assets.

## Download Formats
- **PNG Atlas:** Single sprite-sheet PNG containing all frames laid out in a labeled grid. Generated via canvas.toDataURL(). Dimensions auto-calculated from inventory count × frame count.
- **SVG Export:** Each individual asset exported as a standalone SVG file via programmatic SVG path construction from the Canvas drawing commands. Download triggered per-item or batch.

## Viewer UX
Filmstrip-style horizontal scroll layout. The active asset is displayed large (128px scaled) center-stage with its full animation loop playing. Below the hero view, a filmstrip row shows all 16 assets as thumbnails at 64px. Clicking a thumbnail swaps the hero view. A play/pause toggle controls animation. Ambient ember particles (small #FF6B35 circles, 2–4px radius, drifting upward at 0.3 opacity) float behind the entire viewer area. On hover over any thumbnail, the obsidian surface catches a brighter rim-light from below (increase glow intensity by 30%). Entrance animation: the viewer panel rises from the bottom with a lava-glow shadow beneath it, settling into place over 600ms ease-out.

## Poster Frame
At ~1.5 seconds, the viewer displays: the full 16-item filmstrip grid visible, the Obsidian Warrior playing idle animation in the hero slot, ember particles rising, magma underglow pulsing softly beneath each thumbnail. Caption reads "OBSIDIAN VOLCANO RITUAL KIT — 16 ASSETS" in Cormorant Garamond.

## Type Pairing
Studio chrome uses **Cormorant Garamond** for display/headings (asset names, pack title) and **IBM Plex Mono** for technical labels (frame counts, dimensions, format tags). Never Inter, Roboto, or Arial.

## Hard Constraints
- All sprites drawn procedurally via Canvas 2D API — zero external image dependencies
- Every asset must share the obsidian bevel + magma underlight treatment
- Readable silhouettes at 32px minimum
- No stick figures, no emoji-style kits, no primitive cubes/spheres as hero elements
- No purple-glow SaaS chrome, no cream+terracotta clichés
- Single HTML file, self-contained
- PNG atlas download must produce a valid downloadable file
- Animation loops must be smooth at 12fps
- Total word count of this prompt ≥ 400
