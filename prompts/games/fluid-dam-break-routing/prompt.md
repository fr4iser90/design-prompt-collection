Build a single-viewport Canvas 2D fluid-routing puzzle. Title: **Sluice Gate**. Background #0B132B. All rendering on one `<canvas>` element sized to viewport.

## Core Loop
Water pours from a fixed source at top-center. Player toggles sluice gates (click to swing 0°↔90°) to redirect flow into three collection basins placed across the lower play area. Fill all three basins to their marked waterline before the 30-second supply timer expires. If any water particle contacts the red contamination zone for >2 cumulative seconds, the run ends immediately.

## Input
- **Click/tap** on a gate object → toggles between fully closed (0°) and fully open (90°). Animate rotation over 200ms with ease-out.
- No keyboard input required. Pointer only.

## Physics & Particles
Maintain 200–400 active water particles. Each particle: position, velocity, radius 3px. Apply gravity (vy += 0.15 per frame). Collide against static terrain walls (rectangles) using axis-aligned reflection with 0.3 restitution. Gates are rotating line segments; compute collision normal from current angle and reflect velocity. Particles that settle (speed < 0.5 for 60 frames) become "pooled" — freeze them in place but keep them rendered. Pooled particles contribute to basin fill level (count pooled particles inside basin bounds / target count = fill percentage).

Particles that exit the canvas bottom or enter drain holes are removed. Source emits 3 particles/frame from a 20px-wide nozzle for 30 seconds (~5400 total spawns, cap active at 400 by recycling oldest).

## Entities
- **Source**: top-center, 20px wide, constant emission.
- **Gates**: 5 per layout. Each is a 60px line segment anchored at one end. Draw as #3A506C rectangle rotated around anchor. Closed = vertical (blocks flow), Open = horizontal (allows pass).
- **Basins**: 3 U-shaped containers along the bottom. Each has a dashed white fill-line at its target height. Basin walls are solid terrain rectangles.
- **Contamination zone**: 1 red (#FF4444) rectangle, ~80×40px, placed mid-field. Any particle overlapping it starts a 2-second timer. If cumulative contact exceeds 2s → game over.
- **Drain holes**: 2 small gaps in the floor where particles fall through and are destroyed.
- **Terrain walls**: static gray (#3A506C) rectangles forming channels and ledges.

## Fail / Win
- **Fail**: contamination timer exceeds 2s → screen flashes red, toxic particle scatter animation (30 red particles explode upward), alarm buzz via oscillator node (200Hz square wave, 500ms), then show "CONTAMINATED" overlay with restart button.
- **Win**: all 3 basins reach 100% fill → green glow on each basin, completion chord (three ascending sine tones), "CLEARED" text, score = remaining time × 100.
- **Timeout**: if 30s elapse without all basins filled → fail state with "SUPPLY EXHAUSTED" message.

## Feel
- Gate toggle: white flash (2-frame opacity spike) on hinge point.
- Basin fill milestone (every 25%): brief green pulse on basin outline.
- Contamination warning: red border pulses on the contamination zone when any particle is inside.
- Water particles: #5BC0BE circles with slight alpha variation (0.7–1.0) for depth.

## Palette
Background #0B132B, water #5BC0BE, terrain/gates #3A506C, HUD text #FFFFFF, accent/warning #FF9F1C, contamination #FF4444.

## Type
HUD labels: JetBrains Mono 14px. Overlay titles: Outfit 32px bold. Load via Google Fonts.

## Constraints
Single HTML file. No external assets. No libraries beyond vanilla JS + Web Audio API. Must run at 60fps with 400 particles. One hardcoded level layout. Canvas fills viewport with no scrollbars.

## Acceptance Criteria
- [ ] Clicking a gate visibly rotates it and redirects water flow within 1 second.
- [ ] Water pools realistically in basins (particles accumulate, don't disappear).
- [ ] Basins show measurable fill progress via particle count.
- [ ] Contamination zone triggers game-over after 2s of contact.
- [ ] 30s timer counts down visibly in HUD.
- [ ] Win state triggers when all 3 basins are full.
- [ ] Runs at stable framerate with 300+ particles.
