## Concept

The Lacustris Amphibian Warband is a production-grade 2D game-kit containing 14 assets unified by a single biological material thesis: wet amphibian/reptile skin rendered with a shared mucus-specular highlight pass. The pack serves tactical RPG developers who need cohesive character, hazard, prop, UI, and VFX sprites that feel like they belong to the same swamp-biome ecosystem. The visual target is serious biological texture work — not cartoony frogs or pond clichés — with tactical-game posture, threat-readable silhouettes, and bioluminescent detail that reads clearly at 64×64 pixels. The studio page itself is a utility tool: filmstrip browser, detail inspector, and real file downloads. No marketing fluff, no hero sections, no CTA buttons selling nothing.

## Palette

Five-color constrained palette with explicit semantic roles:
- `#1A3A2A` (Swamp Green) — primary skin base across all organic assets; darkest common ground tone.
- `#2EC4B6` (Biolume Teal) — specular highlight tint, bioluminescent emission, VFX particle midtones.
- `#FF9F1C` (War Paint Orange) — hazard indicators, threat markings, warning sigils, aggression signaling.
- `#3D0814` (Deep Maroon-Black) — shadow floors, pupils, edge definition, ink-cloud VFX core.
- `#C7FCCF` (Gland Glow Pale Green) — self-illuminating wart clusters, UI glyph fills, particle cores, health-bar moss.

Derived shades allowed: darken any base by 15–30% for shadow ramps; lighten by 10–20% for specular peaks. No hues outside the green-teal-orange-maroon spectrum.

## Type

Studio chrome typography:
- **Geologica** (weight 700–800) for headings, asset names, section titles. Slight letter-spacing (+0.02em) for label legibility.
- **Space Mono** (weight 400) for metadata: file dimensions, format badges, inventory counts, download labels.
- Loaded via Google Fonts `<link>`. Fallback: monospace system stack. Absolutely no Inter, Roboto, Arial, or system-ui as primary chrome font.

## Layout

Single-page utility studio. Structure top-to-bottom:
1. **Header bar** (fixed, 48px): Pack title left-aligned in Geologica, item count badge right-aligned in Space Mono.
2. **Filmstrip** (horizontal scroll container, height 160px): 14 asset thumbnails at 128px (2× native), evenly spaced with 16px gaps. Scroll-snap to nearest item. Active item has a `#2EC4B6` bottom-border indicator.
3. **Detail Panel** (centered, max-width 400px): Selected asset rendered at 256px on a neutral dark background (`#1A3A2A` at 90% opacity). Asset name below in Geologica. Metadata row (dimensions, category, format) in Space Mono.
4. **Download Section**: Two buttons — "Download PNG Atlas" (full sheet) and "Download SVG" (selected item). Styled as flat rectangles with `#2EC4B6` border, no rounded corners exceeding 2px radius.
5. **Inventory Grid** (below detail, collapsible): Compact 7×2 grid showing all 14 items at 48px with category color-coded dots.

Responsive: at <768px, detail panel stacks below filmstrip; inventory grid becomes 4×4.

## Motion

Three motion layers:

**Entrance (page load):** Each filmstrip thumbnail rises from 20px below its final Y position with opacity 0→1 over 400ms, staggered 120ms apart (total entrance ~1.8s for 14 items). A thin translucent water-sheet rectangle (height 8px, color `#2EC4B6` at 30% opacity) stretches downward from the asset's bottom edge during rise, then snaps back — simulating surface tension breaking as the sprite emerges from water. Easing: cubic-bezier(0.33, 1, 0.68, 1) (ease-out cubic).

**Ambient (detail panel, continuous):** A specular highlight band — linear gradient from transparent through `#C7FCCF` at 40% opacity back to transparent, width ~30% of asset bounding box — translates horizontally across the asset's upper contour region. Period: 3000ms, linear. Clipped to the asset's drawn area using a secondary canvas mask. This creates the peristaltic mucus-shimmer effect.

**Interaction (hover/select):** On hover, asset scales to 1.05× over 150ms and bioluminescent elements brighten (glow radius +2px, opacity +20%). On click, detail panel updates with a 200ms crossfade. Keyboard navigation: left/right arrows move selection; holding shift while two adjacent items are highlighted triggers territorial display micro-animation (sub-element scaleY oscillation on throat/dorsal regions, 600ms duration).

## Constraints

- **Single HTML file.** No external images, no sprite sheets loaded from URLs. All 14 assets drawn procedurally via Canvas 2D API (paths, bezier curves, radial/linear gradients, composite operations).
- **No Blender, Godot, or external 3D engines.** Canvas 2D only for 2D asset generation.
- **Deterministic rendering.** No unseeded Math.random(). Use fixed coordinate arrays or a seeded PRNG if noise is needed.
- **Silhouette readability at 32px.** Every asset must maintain recognizable form when scaled to half its native size. Test mentally: can you distinguish Player from Enemy from Prop at thumbnail scale?
- **Shared specular pass.** Implement a reusable function `drawWetSpecular(ctx, path, lightAngle)` that overlays the mucus highlight on any asset path. Called once per asset draw.
- **No stick figures, emoji, primitive cubes/spheres, or "simple shapes" packs.** Every asset has anatomical complexity: multiple limbs, textured skin regions, bioluminescent details.
- **No marketing landing-page structure.** This is a tool/studio. No hero banners, no testimonials, no pricing tables.
- **No purple-glow SaaS aesthetic, no cream+terracotta palette.** Strict adherence to the five-color swamp palette.
- **Performance:** Initial render completes within 2s on mid-range hardware. Total inline JS under 80KB.
- **Accessibility:** Filmstrip navigable via keyboard. Download buttons have aria-labels. Detail panel announces asset name changes via aria-live.

## Pack Type

Game-kit (2D). Cohesive set spanning five categories: Player (2), Enemy/Hazard (4), Props (3), UI Plates/Glyphs (3), VFX (2). Total: 14 items. All authored at 64×64 logical pixels. Target use case: tactical RPG battle maps and unit displays.

## Style Bible

**Material:** Wet amphibian skin with dual-layer specular. Layer 1: broad diffuse sheen (base color −20% luminance, soft gradient following form curvature). Layer 2: narrow high-intensity highlight strip (2–4px wide) on upper-left contours, tinted `#2EC4B6` or `#C7FCCF` based on tissue classification (muscle vs. gland).

**Edge language:** Zero hard strokes/outlines. Silhouette defined purely by value contrast — darkest edge pixel is `#3D0814`. Limb endings: webbed membranes (triangular fills between digit paths) or suction-pad circles. No geometric bluntness.

**Light:** Simulated overhead key at ~30° from vertical, slightly warm. Specular sits upper-left. Bioluminescent warts self-illuminate with radial gradient in `#C7FCCF`, falloff radius 3–4px at native scale.

**Silhouette hierarchy:** Primary mass (torso/core) → secondary masses (limb clusters with negative space between digits) → tertiary detail (dorsal ridges, cranial crests breaking top contour for threat readability). Minimum feature size: 2px at 64px native.

**Texture differentiation within cohesion:** Players have smoother skin with prominent war-paint markings (`#FF9F1C`); Enemies have rougher texture with more aggressive dorsal structures; Hazards use the same skin material but in unnatural configurations (pooled, coiled); Props incorporate non-organic materials (bone, stone) but are bound by the same lighting and edge rules; UI elements abstract the footprint/claw motif into geometric glyphs.

## Inventory

14 items, all 64×64px native:

1. **Tidecaller Warrior** (Player) — Upright quadrupedal stance, webbed forelimbs spread, dorsal crest of 5 spikes, war-paint stripes across face in `#FF9F1C`, biolume warts along spine in `#C7FCCF`.
2. **Muck Stalker** (Player) — Low crouched silhouette, elongated five-digit hands, trailing mucus drip from chin, fewer dorsal features, streamlined for speed readability.
3. **Bog Lurker** (Enemy) — Flattened benthic body, oversized maw with visible teeth ridges, `#FF9F1C` throat flash patch, eyes positioned dorsally for ambush readability.
4. **Spine Drake** (Enemy) — Upright bipedal, pronounced segmented dorsal ridge (7 segments), smaller biolume warts, clawed feet, thinner limbs suggesting agility.
5. **Acid Pool Node** (Hazard) — Circular pool disc with dissolving-edge rim (irregular bezier boundary), bubble clusters rising from center, color shift from `#1A3A2A` center to `#2EC4B6` edge.
6. **Snare Tendril** (Hazard) — Coiled vertical tendril with 4 suction-cup terminal bulbs, membrane stretched between coils, subtle `#C7FCCF` vein network.
7. **Tide-Pool Altar** (Prop) — Flat stone slab (grey-green desaturated), encrusted with living anemone-coral growths in `#2EC4B6`, central depression filled with still water (specular reflection).
8. **Bone Totem** (Prop) — Column of 4 stacked vertebrae shapes, interlocking membrane wraps, topmost bone split into antler-like forks, `#3D0814` deep shadows in cavity spaces.
9. **Spawn Cluster** (Prop) — Irregular egg-sac mass (translucent outer membrane), 5–7 visible embryo shapes inside as darker forms, faint `#C7FCCF` internal glow suggesting life.
10. **Health Bar Frame** (UI) — Organic chitin border (segmented exoskeleton curve), interior channel for fill, moss-texture fill area in `#C7FCCF`, damage state shown as cracked chitin.
11. **Tribal Command Rune** (UI Glyph) — Angular abstraction of amphibian foot-web pattern, 5-pointed star-fish geometry, solid `#C7FCCF` fill on transparent background, clean geometric edges contrasting organic assets.
12. **Threat Warning Sigil** (UI Glyph) — Three parallel claw-slash marks in `#FF9F1C`, angled 15° from vertical, on dark `#3D0814` rounded-rectangle plate, high contrast for alert states.
13. **Ink Cloud Burst** (VFX) — Radial expansion pattern: dense `#3D0814` core fading outward through `#1A3A2A` to `#2EC4B6` wispy tendrils at perimeter, 8–12 irregular blob arms.
14. **Mucus Projectile Arc** (VFX) — Elongated teardrop shape stretching horizontally, leading edge sharp in `#2EC4B6`, trailing edge fragmenting into 4–5 drip-off droplets of decreasing size, translucent body.

## Download

Three export formats available to user:

1. **PNG Atlas (512×512):** All 14 sprites arranged in an 8-column × 2-row grid (each cell 64×64, padded to fit). Generated client-side by compositing individual asset canvases onto a master canvas, then exported via `toDataURL('image/png')`. Transparent background. Triggered by "Download Full Atlas" button.

2. **Individual SVG:** Each asset's path data reconstructed as SVG `<path>` elements with appropriate `fill` attributes. Simplified from the Canvas raster representation — main silhouette paths and major detail layers preserved. Exported as downloadable `.svg` file via Blob URL. Triggered per-item via dropdown on detail panel.

3. **Metadata JSON:** Array of objects `{name, category, index, dimensions: {w:64, h:64}, pivotX, pivotY}`. Available as a fourth download option labeled "Export Manifest".

All downloads use `URL.createObjectURL` + programmatic `<a>` click. No server required.

## Viewer

**Primary interface:** Horizontal filmstrip (scroll-snap container) displaying all 14 assets at 128px rendered size (2× native for visibility). Items spaced 16px apart. Active/selected item indicated by 3px bottom border in `#2EC4B6`.

**Detail panel:** Centered below filmstrip, shows selected asset at 256px (4× native) on dark background. Ambient specular sweep animates continuously on this larger rendering. Asset name in Geologica 700 below. Metadata line in Space Mono: "64×64 · [Category] · Item [N]/14".

**Navigation:** Click thumbnail to select. Left/right arrow keys cycle selection. Shift+arrow selects adjacent pair (triggers territorial display interaction). Home/End jump to first/last.

**Entrance sequence:** On page load, filmstrip items animate in sequentially (stagger 120ms, rise-from-below with water-sheet drip). First item reaches final position at ~120ms; last at ~1680ms. At 1.5s mark (poster frame): all items visible, first item auto-selected, detail panel showing Tidecaller Warrior with specular sweep mid-animation.

**Mobile (<768px):** Filmstrip remains horizontal scroll. Detail panel moves below filmstrip, full-width. Inventory grid collapses to 4 columns. Touch-friendly: minimum tap target 44px.

## Acceptance Criteria

1. ✅ Page loads and all 14 assets render in filmstrip within 2 seconds on mid-range hardware.
2. ✅ Each asset is procedurally drawn via Canvas 2D — zero external image references or data URIs for pre-made art.
3. ✅ All 14 assets share the visible wet-specular highlight treatment (narrow bright strip on upper-left contours).
4. ✅ Silhouettes are distinguishable at 32px scale (test: scale detail panel rendering to 32px, confirm form recognition).
5. ✅ "Download PNG Atlas" button produces a valid 512×512 transparent PNG with all 14 sprites visible.
6. ✅ Per-item "Download SVG" produces a valid SVG file with path data matching the asset silhouette.
7. ✅ Entrance animation plays on load: staggered rise-from-below with water-sheet drip effect, completing within 2s.
8. ✅ Detail panel shows continuous ambient specular sweep animation (~3s period).
9. ✅ Typography in chrome uses only Geologica (headings) and Space Mono (body/metadata). No Inter, Roboto, or Arial.
10. ✅ Color palette strictly limited to the five specified hex values and their derived tints/shades.
11. ✅ No stick figures, emoji characters, primitive geometric shapes as primary forms, or placeholder aesthetics.
12. ✅ No marketing/landing-page layout elements (no hero banner, no CTA, no testimonial section).
13. ✅ Responsive: functional layout at 375px viewport width and 1440px viewport width.
14. ✅ Keyboard navigation works: arrow keys change selection, Shift+Arrow triggers pair interaction.
15. ✅ Single HTML file with no build step required — opens directly in browser.

## Type pairing
Geologica (Display) + Space Mono (Body)
