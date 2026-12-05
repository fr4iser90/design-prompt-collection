## Concept

**Ossuary Bone Covenant** is a production-grade 2D game kit built around a single thesis: skeletal material treated as a full tonal system — not white, but layered ivory, amber, ash, and emissive marrow-red. The kit spans player character, enemy/hazard roster, environmental props, UI chrome, and VFX frames, all unified under one style bible so any developer can drop them into a dark-fantasy project without visual dissonance. The studio page itself is the deliverable: a self-contained HTML file that renders every asset procedurally via Canvas 2D, lets users inspect frames in a filmstrip viewer, and exports real PNG atlases and SVG files.

The fantasy tone is somber ecclesiastical horror — think ossuary catacombs lit by bioluminescent decay, not campy Halloween. Bone is sacred architecture here: each sprite carries weight, density, and the quiet dread of something that was once alive reassembled by will alone.

## Pack type

Game-kit (2D). Contains Player sprite, Enemy/Hazard sprites, Environmental Props, UI Plates, and VFX frame sequences — 14 items total in one cohesive visual language.

## Style bible

**Materials:** Three-tone bone shading per segment. Cortical highlight (#F2E6D0) on the upper-left facing surface, dentin midtone (#C4A35A) filling the body mass, ash-dark contour (#3D2B1F) as a 1–2px irregular outline simulating chipped calcite edges. Weathered areas show exposed trabecular texture — fine cross-hatching within the midtone zone.

**Edge language:** Outlines are never perfectly smooth. Path points are offset by Perlin-like noise (amplitude 0.5–1.5px at 64px scale) to create organic chip-and-crack silhouettes. Joints show slight separation gaps filled with shadow (#1A0F0A).

**Light:** Implied single key light from upper-left. Highlights consistently placed on superior-anterior surfaces. No cast shadows needed at sprite scale — depth comes from value contrast alone.

**Marrow luminescence:** Deep red (#8B1A1A) bleeds through fracture lines, joint cavities, and eye sockets. Rendered as soft radial gradients behind the bone layers, creating an inner-fire effect. This is the kit's signature differentiator — every set piece has at least one marrow-glow accent.

**Silhouette readability:** At 32×32px native, skull shapes must read as skulls (visible eye sockets, nasal cavity, jaw line). Limb bones must show characteristic proportions. No abstraction that sacrifices anatomical recognition.

**Hex role assignment:**
- #F2E6D0 — bone cortex highlight, UI text on dark backgrounds
- #C4A35A — bone dentin midtone, gold rune inscriptions
- #3D2B1F — outline, weathering, wood/metal prop accents
- #8B1A1A — marrow glow, emissive cracks, health-bar fill, danger indicators
- #1A0F0A — deepest shadow, background fill, negative space within forms

## Inventory

**Total: 14 items across 5 categories.**

### Player (1 item)
1. **Skeleton Warrior** — 4-frame idle animation @ 64×64px. Shows subtle breathing motion (rib expansion), marrow-pulse brightening, slight head tilt. Drawn with full anatomical suggestion: skull, ribcage, pelvis, femurs, tibiae, humeri, forearms, hands gripping a femur blade.

### Enemies / Hazards (5 items)
2. **Crypt Crawler** — 2-frame skitter @ 48×48px. Low multi-legged skeletal arachnid. Thin bone legs with joint highlights, carapace of fused small bones, single row of marrow-glow eyes.
3. **Bone Sentinel** — 3-frame stomp @ 64×96px. Towering figure made of stacked skulls forming a torso, massive femur arms, vertebra-column legs. Weight conveyed by compressed lower skulls.
4. **Marrow Wraith** — 2-frame drift @ 48×64px. Translucent floating ribcage with trailing vertebral column. Heavy use of #8B1A1A glow through ribs. Semi-transparent cortex layer.
5. **Femur Projectile** — 4-frame spin @ 32×32px. Single polished femur rotating. Highlight sweeps across surface per frame to sell rotation.
6. **Ossuary Trap** — 3-frame sequence (open → snap → close) @ 48×48px. Floor-mounted jaw mechanism made of mandible bones. Teeth interlock with audible-suggested gap tension.

### Props (4 items)
7. **Ribcage Arch** — Static @ 64×96px. Environmental doorway formed by curved rib bones meeting at a spinal-column keystone. Marrow glow visible in the arch's interior darkness.
8. **Skull Lantern** — Static @ 32×48px. Cranium suspended from a bone chain link. Eye sockets and nasal cavity emit #8B1A1A glow. Jaw hangs slightly open.
9. **Bone Throne** — Static @ 64×64px. Seat constructed from large vertebrae, armrests are curved femurs, back is a fan of rib bones. Cracked and weathered with moss-free ash accumulation in crevices.
10. **Crypt Wall Tile** — Seamless 32×32px tile. Mortar lines between bone-brick pattern. Subtle surface pitting and hairline fractures with faint marrow seepage.

### UI Plates (2 items)
11. **Health Bar Frame** — 128×32px. Carved bone bezel with organic irregular edges. Interior channel fills left-to-right with #8B1A1A marrow liquid. End caps are stylized femur heads.
12. **Rune Dialog Plate** — 192×96px. Flat calcite tablet with chipped corners. Surface inscribed with angular rune characters in #C4A35A. Border carved with interlocking bone-motif filigree.

### VFX (2 items)
13. **Necrotic Burst** — 6-frame radial explosion @ 64×64px. Begins as concentrated #8B1A1A core, expands outward with bone-shard particles trailing marrow-light. Final frames fade to ash-grey dust.
14. **Bone Dust Trail** — 4-frame particle wake @ 48×24px. Small ivory particles with ash trails, fading from opaque to transparent across frames.

## Download

Users receive three export options via Blob-generated files:

1. **PNG Atlas** — All 14 assets' primary frames composited onto a 512×512 power-of-two canvas. Accompanied by a downloadable JSON manifest mapping asset names to {x, y, w, h} UV coordinates. Generated via canvas.toBlob().
2. **SVG Export** — Selected asset exported as layered SVG with named groups: `<g id="cortex">`, `<g id="dentin">`, `<g id="outline">`, `<g id="glow">`. Paths reconstructed from the same procedural geometry used for Canvas rendering.
3. **CSS Sprite Definitions** — A .css file with classes like `.ossuary-skeleton-warrior-idle-0 { background-position: -Xpx -Ypx; width: 64px; height: 64px; }` referencing the atlas dimensions.

Each download button triggers immediate file creation and browser save dialog. No server required.

## Viewer

**Layout:** Full-viewport dark stage (#1A0F0A background). Top bar contains pack title in Cinzel Decorative, category filter tabs (Player | Enemies | Props | UI | VFX | All), and download buttons styled as bone-carved plates.

**Filmstrip:** Horizontal scrollable container below the tab bar. Each asset occupies a card with 4× magnification render on a subtle grid background. Card footer shows asset name (IBM Plex Mono), dimensions, and frame count.

**Playback:** Clicking any multi-frame asset card opens an inline animation preview cycling at 8fps. A small frame counter updates in mono type.

**Hover state:** Periosteum peel-back — the outermost cortex layer animates to 40% opacity over 200ms, revealing an inner rendering pass with denser trabecular line work and brighter marrow exposure beneath.

**Entrance animation:** On page load, cards animate upward from y+40px with 80ms stagger between each. A dust-particle effect (tiny #C4A35A dots drifting upward) accompanies each card's arrival. Cards settle with a 2px overshoot micro-bounce (spring easing, 300ms duration).

**Ambient loop:** All marrow-glow elements pulse in unison on a 1.2s sine wave (opacity oscillates between 0.6 and 1.0). This creates a collective 'heartbeat' rhythm across the entire kit.

**Poster frame @ ~1.5s:** After entrance completes, the default 'All' view shows the complete 14-item grid with title centered above. The Skeleton Warrior is visually prominent (first position, slightly larger card). Marrow glow is mid-pulse. This is the screenshot-worthy moment.

## Palette

Five colors only, no exceptions:
- #F2E6D0 — Ivory cortex (bone highlight, light text)
- #C4A35A — Amber dentin (bone midtone, rune gold, dust particles)
- #3D2B1F — Ash brown (outlines, weathering, structural accents)
- #8B1A1A — Marrow red (emissive glow, health fill, VFX core, danger)
- #1A0F0A — Crypt black (background, deep shadow, negative space)

No additional hues. Gradients interpolate only between these five values.

## Type

- **Display:** Cinzel Decorative (weight 700) — pack title, category tab labels, section headings. Loaded from Google Fonts CDN.
- **Body/Mono:** IBM Plex Mono (weights 400, 500) — asset names, dimension annotations, frame counts, download specifications, JSON manifest preview. Loaded from Google Fonts CDN.

No other typefaces permitted. No Inter, Roboto, Arial, or system defaults.

## Layout

Single-page application. Fixed header (60px) with title and controls. Scrollable main area with horizontal filmstrip. Responsive breakpoints at 768px (tablet) and 1200px (desktop). Cards resize proportionally but maintain 4:1 magnification ratio. Footer contains technical specs summary in IBM Plex Mono.

## Motion

- **Entrance:** translateY(40px → 0) + opacity(0 → 1), 80ms stagger per card, cubic-bezier(0.34, 1.56, 0.64, 1) for micro-bounce overshoot.
- **Ambient:** Sine-wave opacity pulse on all #8B1A1A elements, period 1.2s, range [0.6, 1.0].
- **Interaction (hover):** Cortex layer opacity transition 1.0 → 0.4 over 200ms ease-out. Inner detail layer opacity 0 → 1 over same duration.
- **Playback:** requestAnimationFrame loop at 8fps for frame cycling. No interpolation between frames — crisp pixel-art aesthetic maintained.

## Constraints

- Single HTML file. External dependencies limited to Google Fonts CDN (Cinzel Decorative, IBM Plex Mono).
- All sprites rendered procedurally via Canvas 2D API. No <img>, no base64 embedded images, no external asset CDNs.
- Minimum 14 distinct drawable assets matching the inventory exactly.
- Each asset must have a dedicated draw function accepting (ctx, x, y, scale) parameters.
- Silhouettes readable at 32×32px native resolution.
- Strict five-color palette enforcement — no rgba() values that introduce new hues.
- Download buttons produce real files via Blob + URL.createObjectURL + programmatic anchor click.
- No stick figures, no emoji-style primitives, no placeholder cubes/spheres, no Kenney-style flat shapes without material thesis.
- No marketing landing page language — this is a tool/studio, not a sales pitch.
- Responsive from 768px to 1920px viewport width.
- Zero console errors on load or interaction.

## Acceptance criteria

1. ☐ Page loads with zero console errors and renders all 14 assets within 2 seconds.
2. ☐ Each of the 14 assets is visually distinct, uses only the five defined hex colors, and maintains readable silhouette at 32×32px.
3. ☐ Category tabs (Player, Enemies, Props, UI, VFX, All) filter the filmstrip correctly.
4. ☐ Clicking any multi-frame asset initiates 8fps animation playback with visible frame progression.
5. ☐ Hovering any asset card triggers the periosteum peel-back effect (outer layer fades, inner detail appears).
6. ☐ PNG Atlas download produces a valid .png file with all primary frames composited.
7. ☐ SVG download produces well-formed .svg markup with layered group structure.
8. ☐ Entrance animation executes on load: staggered upward slide with dust particles and micro-bounce.
9. ☐ Marrow-glow ambient pulse is visible on all applicable assets and loops continuously at 1.2s period.
10. ☐ Display typography renders in Cinzel Decorative; technical text renders in IBM Plex Mono.
11. ☐ No colors outside the five-value palette appear anywhere in asset rendering.
12. ☐ At 1.5s post-load, the poster state shows complete grid with title, all assets visible, and glow mid-pulse.
13. ☐ Layout remains functional and visually coherent at 768px, 1200px, and 1920px viewport widths.
14. ☐ All draw functions accept (ctx, x, y, scale) and respond correctly to scale parameter changes.
