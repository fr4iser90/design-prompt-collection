Build a single-file HTML Asset Studio for **Bone Marrow Necro-Bloom Kit** — a cohesive 2D game kit of 14 assets where plant growth erupts from skeletal remains in a body-horror botanical fusion aesthetic.

## Pack type
2D sprite atlas / game-kit. Every asset is drawn procedurally on a shared Canvas2D context at native resolution 64×64 px per sprite cell. No external image files. The kit must be downloadable as a PNG sprite-sheet atlas and individual SVG exports.

## Style bible
Materials: aged ivory bone (#D4A574 base, #8B6F47 shadow), wet loam (#2B1B0E deep, #5C3A1E mid), bioluminescent sap (#7FFF00 glow). Edge language: bone edges are crisp with micro-jagged fracture lines; organic edges are soft, slightly translucent with subsurface-glow bleed. Light model: single top-left key light casting 45° shadows; bioluminescent elements emit their own light pooling onto adjacent bone surfaces. Silhouette rules: every sprite must read clearly at 32px — bone structure provides the hard silhouette anchor, vegetation adds secondary mass without obscuring the skeletal read. No flat fills — all bone surfaces carry a subtle striation texture via parallel thin strokes at varying opacity. Fungal/moss surfaces use stipple-dot clusters. Mycelium lacing = thin branching white-green filaments that appear on every asset as the unifying visual vocabulary.

Hex roles: #2B1B0E = deepest shadow / background void; #5C3A1E = mid-tone earth / bark; #8B6F47 = bone shadow / weathered surface; #7FFF00 = bioluminescent accent / active growth; #D4A574 = bone highlight / primary lit surface.

## Inventory (14 items)
Player (3): Skeleton Warrior idle frame, walk frame A, attack strike frame.
Enemies/Hazards (4): Bone Crawler skitter, Spore Burst mine, Thorn Whip tendril, Fungal Colossus stomp.
Props (4): Ribcage Archway, Femur Sword weapon, Skull Lantern, Root Throne.
UI plates (2): Health Bar frame (bone-carved), Inventory Slot plate (moss-bordered).
VFX (1): Necro-Bloom burst explosion (3-frame sequence counted as one inventory slot).
Each item exists in THREE growth phases: Phase 0 = bare bone, Phase 1 = partial overgrowth (mycelium threading, small fungal clusters), Phase 2 = full necro-bloom (dense vegetation, bioluminescent glow, spore emission). Total render cells = 14 × 3 = 42 frames.

## Download formats
PNG sprite-sheet atlas (single sheet, all 42 frames in a grid layout, 64×64 per cell). Individual SVG export per asset (Phase 2 only, vector reconstruction). JSON manifest mapping frame indices to asset names and phases.

## Viewer UX
Filmstrip viewer: horizontal scrollable strip showing all 14 assets at current growth phase. Each sprite displayed at 128px (2× scale) with label underneath in JetBrains Mono. Above the filmstrip: a growth-phase slider (range input 0–1, step 0.01) that morphs all visible sprites between phases using alpha crossfade between phase frames. Below: a detail panel showing the selected sprite at 256px with metadata (name, phase, category tag). Grid toggle switches filmstrip to a 4-column kit grid layout. Export buttons trigger PNG atlas download and SVG download via Blob URL generation. Poster frame at ~1.5s: the kit grid view with growth slider at 0.7 (partial overgrowth), mycelium entrance animation just completed, all 14 sprites visible with labels.

## Type pairing
Studio chrome uses Playfair Display SC for headings (pack title, section labels) and JetBrains Mono for metadata, frame counts, filenames, and UI controls. Load both from Google Fonts CDN.

## Motion spec
Entrance: On page load, draw procedural mycelium tendrils (bezier curves with branching) that animate from panel edges toward center over 1.2s, connecting to each sprite position. Sprites fade in along the tendril paths with staggered delay (80ms apart). Ambient: Bioluminescent glow overlay on each sprite pulses opacity between 0.4–1.0 on a 2.4s sine wave, offset per sprite by index × 0.3s. Interaction: Slider drag updates growth phase in real-time; sprite canvases re-render with interpolated alpha between phase frames.

## Hard constraints
No external images or asset CDNs. All sprites drawn procedurally via Canvas2D API. No stick figures — bone anatomy must show skull shapes, ribcages, joint structures, femur proportions. No emoji-style simplification. No primitive geometric placeholders. Every sprite must have visible bone texture striations and at least one instance of the mycelium-lacing vocabulary even at Phase 0. Single HTML file. Must work in modern browsers without build tools. Three.js not needed (pure 2D). Canvas element minimum 1024×768 viewport area.
