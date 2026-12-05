Build a single-file HTML Asset Studio for the **Slag Foundry Golem Kit** — a production-grade 2D game kit rendered entirely via Canvas 2D, no external image files.

## Pack Title & Fantasy
SLAG FORGE COVENANT — every asset reads as poured from the same industrial smelting crucible at different cooling stages. The visual thesis is pour-metal physics dictating silhouette language: thick casting seams, gravity-sagged underbellies, crust-fracture surface detail, and forge-glow bleeding through thin walls.

## Pack Type
2D spritesheet / tileset hybrid. All assets authored procedurally on Canvas 2D at native pixel sizes (64×64 base grid). Tagged: game-kit.

## Style Bible
- **Materials**: Cast iron with poured-slag surface texture; oxidized steel panels; semi-molten core glow visible through cracks.
- **Edge language**: Thick 2px dark outline (#1C1410) with inner bevel highlight (#7A8B8C) on upper-left; lower-right edges show cooling-crust fracture (jagged 1px breaks in the outline).
- **Light**: Single forge-source from below-left; rim-light on bottom edges glows #D4521E fading to #FFAA33 at hottest points. No top-down light.
- **Silhouette rules**: Bulky trapezoidal torsos, tapered limbs with visible pour-seam ridges running vertically. No smooth curves — all transitions are faceted or fractured. Minimum readable size: 32×32px.
- **Hex roles**: #1C1410 = outlines/deep shadow; #2E2824 = mid-dark body fill; #7A8B8C = cooled steel highlights/panel edges; #D4521E = active forge-glow/cracks; #FFAA33 = hottest incandescent cores/VFX peaks.

## Inventory (14 items)
1. **Golem Hero** — idle (4 frames), walk (6 frames), strike (3 frames) @ 64×64
2. **Enemy: Slag Crawler** — skitter cycle (4 frames) @ 64×64
3. **Enemy: Crucible Turret** — charge + fire (4 frames) @ 64×64
4. **Enemy: Cinder Wraith** — float + dissipate (4 frames) @ 64×64
5. **Prop: Anvil Block** — static @ 64×64
6. **Prop: Sluice Gate** — open/close (2 frames) @ 64×64
7. **Prop: Molten Ladle** — tilt cycle (3 frames) @ 64×64
8. **Prop: Vent Stack** — ambient puff (2 frames) @ 64×64
9. **UI Plate: Health Bar Frame** — ornate cast-iron border @ 128×32
10. **UI Plate: Inventory Slot** — riveted panel @ 48×48
11. **UI Button: Forge Hammer** — pressed/released states @ 96×32
12. **VFX: Pour Splash** — 5-frame burst @ 64×64
13. **VFX: Cooling Crust Spread** — 4-frame overlay @ 64×64
14. **VFX: Ember Trail** — 3-frame loop @ 32×32

Total frame count: 4+6+3+4+4+4+4+3+2+2+2+5+4+3 = 50 frames minimum.

## Download Formats
- **PNG Atlas**: Single sprite sheet with all frames laid out in labeled rows; generated via canvas.toDataURL().
- **SVG Export**: Each unique asset (not every frame) exported as vector path approximation via programmatic SVG string generation.
- User clicks "Download Atlas" or "Download SVGs" buttons; both trigger immediate file save.

## Viewer UX
Filmstrip layout: horizontal scrollable strip showing all 14 assets in their primary pose/frame. Click any asset to expand into its full animation loop (frame-by-frame playback at 8fps). Below filmstrip: kit grid view toggle showing all assets at actual game scale (32px and 64px) side-by-side for readability verification. Poster frame at ~1.5s: filmstrip fully populated, hero centered and mid-stride, forge-glow at peak rotation angle.

## Type Pairing (Studio Chrome)
Display: Oswald Bold (Google Fonts CDN). Body/UI labels: Barlow Semi Condensed (Google Fonts CDN). Never Inter, Roboto, or Arial.

## Motion Spec
- Entrance: On page load, each filmstrip cell rises from bottom with a slag-pool gradient wipe; cooling-crust fracture lines animate across each asset's surface over 600ms staggered by 80ms per item.
- Ambient: A rotating rim-light gradient (conic, 12°/sec) applied as an overlay on each displayed asset, simulating forge-glow direction change.
- Interaction: Hover triggers re-molt — asset brightens toward #FFAA33, edges soften (shadow blur increases), then cools back to normal over 400ms ease-out.

## Constraints
- Single HTML file. No external images. All art drawn via Canvas 2D API.
- Google Fonts CDN allowed for Oswald Bold + Barlow Semi Condensed only.
- No stick figures, emoji, primitive cubes/spheres, flat Kenney clones.
- No steampunk brass cliché, no purple energy glow, no cream+terracotta palette.
- Every asset must share the unified crucible-metal vocabulary: same outline weight, same light direction, same crack/seam language.
- Silhouettes must be readable at 32×32px (test rendering required).

## Acceptance Criteria
1. Page loads with filmstrip showing all 14 assets animated.
2. Clicking any asset expands it to full animation loop at 8fps.
3. Grid toggle shows all assets at 32px and 64px simultaneously.
4. Download Atlas button produces a valid PNG sprite sheet.
5. Download SVGs button produces downloadable SVG strings.
6. All assets use only the 5 defined hex colors plus transparency.
7. Outline weight is consistent (2px) across all items.
8. Light direction is consistently below-left on all assets.
9. No external image resources loaded.
10. Typography uses Oswald Bold for headings and Barlow Semi Condensed for labels.
11. Entrance animation completes within 2 seconds of page load.
12. Hover re-molt effect triggers and resolves within 400ms.
