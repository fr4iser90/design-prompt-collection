Build a single-file HTML Asset Studio for the **Lacustris Amphibian Warband** — a cohesive 2D game-kit pack of 14 hand-authored assets rendered entirely via Canvas 2D, designed for tactical RPG use at 64×64 pixel scale.

---

## Pack Type

Game-kit: one visual language spanning Player units, Enemy/Hazard creatures, environmental Props, tribal-mark UI glyph plates, and VFX sprite sheets. Every asset shares the same wet-skin specular rendering pass so disparate designs read as taxonomically related species within a single biome.

---

## Style Bible

**Material thesis:** Amphibian/reptile wet skin. All organic surfaces carry a dual-layer specular: a broad diffuse sheen (base color darkened 20 %) plus a narrow, high-intensity highlight strip that tracks contour curvature. This highlight is tinted toward `#2EC4B6` (teal bioluminescence) or `#C7FCCF` (pale gland glow) depending on tissue type.

**Edge language:** No hard outlines. Silhouette edges are defined by value contrast against background — darkest edge tone is `#3D0814` (deep maroon-black). Limb terminations end in webbed membranes or suction-pad digits; no blunt geometric cuts.

**Light model:** Single overhead key light (simulated warm wash at ~30° from vertical). Specular highlights sit on upper-left contours. Bioluminescent warts emit self-illumination in `#C7FCCF` with a soft radial falloff over 3–4 px.

**Silhouette rules:** Readable at 32 px. Primary mass = torso blob; secondary masses = limb clusters with negative space between digits. Dorsal ridges or cranial crests break the top contour for threat readability. No circular blobs without appendage detail.

**Hex roles:**
- `#1A3A2A` — primary skin base (dark swamp green)
- `#2EC4B6` — bioluminescent accent / specular tint
- `#FF9F1C` — warning/war-paint marking, hazard indicator
- `#3D0814` — deepest shadow, pupil, edge definition
- `#C7FCCF` — gland glow, UI glyph fill, VFX particle core

---

## Inventory (14 items)

| # | Category | Name | Notes |
|---|----------|------|-------|
| 1 | Player | Tidecaller Warrior | Idle pose, webbed forelimbs, dorsal crest, war-paint stripes in `#FF9F1C` |
| 2 | Player | Muck Stalker | Crouched silhouette, elongated digits, mucus-drip trail |
| 3 | Enemy | Bog Lurker | Ambush predator, flattened body, wide maw, `#FF9F1C` throat flash |
| 4 | Enemy | Spine Drake | Upright bipedal, spiked dorsal ridge, smaller biolume warts |
| 5 | Hazard | Acid Pool Node | Bubbling pool disc with dissolve-edge rim |
| 6 | Hazard | Snare Tendril | Coiled vine-tendril with suction-cup tips |
| 7 | Prop | Tide-Pool Altar | Stone slab encrusted with living coral-anemone growth |
| 8 | Prop | Bone Totem | Stacked vertebrae column wrapped in membrane |
| 9 | Prop | Spawn Cluster | Egg sac mass with visible embryos inside |
| 10 | UI Plate | Health Bar Frame | Organic chitin border, moss-fill interior |
| 11 | UI Glyph | Tribal Command Rune | Angular amphibian-footprint glyph in `#C7FCCF` |
| 12 | UI Glyph | Threat Warning Sigil | Claw-slash mark in `#FF9F1C` on dark plate |
| 13 | VFX | Ink Cloud Burst | Expanding particulate cloud, dark center fading to teal edge |
| 14 | VFX | Mucus Projectile Arc | Stretchy strand projectile with drip-off particles |

All sprites authored at 64×64 logical pixels. Each drawn procedurally on Canvas 2D with path-based shapes, gradient fills simulating subsurface scattering, and the shared specular overlay pass.

---

## Download Formats

Users receive:
1. **PNG Atlas** — single 512×512 sheet (8×2 grid of 64px cells), transparent background, generated client-side via canvas.toDataURL.
2. **Individual SVGs** — each asset exported as vector `<path>` data preserving silhouette and fill layers.
3. **Sprite metadata JSON** — name, frame index, category tag, pivot point.

Download button per item + "Download Full Atlas" button.

---

## Viewer UX

**Layout:** Horizontal filmstrip (scroll-snapped) showing all 14 assets at 128px zoom (2× scale from native 64px). Below the strip: detail panel showing selected asset at 256px with specular animation running.

**Filmstrip behavior:** Assets enter sequentially on page load — each rises from below the strip baseline with a water-sheet drip effect (a thin translucent rectangle stretches downward then snaps back, simulating surface tension breaking). Entrance stagger: 120ms per item, ease-out cubic.

**Ambient motion:** On the detail panel, a specular highlight band sweeps along the asset's contour in a slow peristaltic wave (period ~3s). Implemented as a clipped gradient that translates along the bounding shape's top edge.

**Interaction:** Hovering an asset scales it 1.05× and intensifies its bioluminescent glow. Clicking opens the download dropdown. If two adjacent assets are both hovered (via keyboard arrow keys), a territorial-display micro-animation plays: throat pouch inflates (scale Y on a sub-path) and dorsal spikes extend.

**Poster frame @ 1.5s:** The filmstrip has fully entered, the first asset (Tidecaller Warrior) is selected in the detail panel with its specular sweep mid-cycle, and the full atlas preview thumbnail glows in the corner.

---

## Studio Chrome Type

- Display/Headings: **Geologica** (Google Fonts) — bold weight, slight tracking increase for labels.
- Body/Metadata: **Space Mono** — for file sizes, dimensions, format tags, inventory counts.
- No Inter, Roboto, or Arial anywhere in chrome.

---

## Hard Constraints

- Single HTML file. No external image assets. All art drawn via Canvas 2D API paths and gradients.
- Google Fonts loaded via `<link>` for Geologica and Space Mono only.
- No stick figures, no emoji, no primitive cubes/spheres as hero assets.
- No marketing landing-page layout — this is a utility studio/tool page.
- No purple-glow SaaS chrome, no cream+terracotta palette.
- Canvas drawing must be deterministic (seeded or fixed coordinates, no Math.random without seed).
- All 14 assets must be visually distinct yet share the wet-specular material pass.
- Total JS must remain under 80KB uncompressed for single-file viability.
- Mobile-responsive: filmstrip scrolls horizontally; detail panel stacks below on viewports < 768px.

---

## Acceptance Criteria

1. ✅ Page loads and renders all 14 assets in a horizontal filmstrip within 2 seconds.
2. ✅ Each asset is visually distinct, readable at 32px, and shares the wet-specular highlight treatment.
3. ✅ Selecting an asset shows a 256px detail view with animated specular sweep.
4. ✅ "Download PNG Atlas" produces a valid 512×512 transparent PNG containing all 14 sprites.
5. ✅ Individual SVG download works for each asset.
6. ✅ Entrance animation plays on load with staggered rise-from-below effect.
7. ✅ No external image files referenced; all art is procedural Canvas 2D.
8. ✅ Typography uses Geologica + Space Mono exclusively in chrome.
9. ✅ Color palette restricted to the five specified hex values (plus derived tints/shades).
10. ✅ Responsive layout functions at 375px and 1440px widths.
