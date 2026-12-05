## Concept
Sluice Gate is a physics-puzzle toy rendered entirely in Canvas 2D. A fixed water source pours particles downward through a maze of static terrain walls. The player clicks sluice gates to open or close them, redirecting flow into three collection basins. Particle physics approximates fluid behavior: gravity pulls particles down, collisions reflect them off surfaces, and settled particles pool in place. The tension comes from limited time and the risk of misrouting water into a deadly contamination zone. This is a playable puzzle, not an atmosphere piece — every interaction changes flow direction measurably.

## Core loop
Observe current water path → decide which gates to toggle → risk routing water near the contamination zone → reward by filling basins to target level → next run resets with same layout (score based on speed). Reset is instant via restart button on win/fail overlay.

## Input
- **Pointer down** on a gate hitbox (expanded 10px around gate line segment) → toggle gate state. Gate animates rotation from current angle to target (0° or 90°) over 200ms ease-out.
- No drag, no keyboard. Single click/tap interaction.
- Restart button appears on win/fail overlay; clicking it resets all state.

## Fail / win
**Fail condition 1 — Contamination**: Any water particle whose center overlaps the red contamination zone rectangle begins accumulating contact time for that zone. If cumulative contact across all particles reaches 2.0 seconds total, trigger game over. Show red flash, scatter 30 red particles upward with random velocities, play 200Hz square-wave buzz for 500ms, display "CONTAMINATED" in Outfit 32px with restart button.

**Fail condition 2 — Timeout**: 30-second countdown reaches zero before all basins are filled. Display "SUPPLY EXHAUSTED" with restart button.

**Win condition**: All 3 basins reach 100% fill (pooled particle count ≥ target per basin). Trigger green glow animation on each basin, play ascending three-tone chord (440Hz, 554Hz, 659Hz sine waves, 200ms each staggered), display "CLEARED" with score = remaining_seconds × 100.

## Entities
- **Water source**: Fixed position top-center. Emits 3 particles per frame from a 20px-wide horizontal nozzle. Active for 30 seconds. Cap active particles at 400 (recycle oldest when exceeded).
- **Water particles**: Circles, radius 3px, color #5BC0BE with alpha 0.7–1.0 randomized at spawn. Properties: x, y, vx, vy, age, pooled (boolean), poolTimer.
- **Gates**: 5 per level. Each is a 60px line segment with an anchor point at one end. Rendered as a 6px-wide rectangle in #3A506C, rotated around anchor. States: CLOSED (vertical, blocks flow) and OPEN (horizontal, allows passage). Collision uses the current interpolated angle to compute surface normal.
- **Basins**: 3 U-shaped containers positioned along the bottom third of the canvas. Each basin interior is ~100px wide, ~80px tall. Walls are 8px-thick terrain rectangles. Target fill = 40 pooled particles per basin. Dashed white line marks target height.
- **Contamination zone**: 1 rectangle, 80×40px, colored #FF4444 with 0.6 alpha. Placed mid-field where careless routing sends water.
- **Drain holes**: 2 gaps (20px wide) in the floor terrain. Particles falling through these are destroyed.
- **Terrain walls**: Static rectangles in #3A506C forming ledges, channels, and barriers that shape water flow paths.

## Feel
Gate toggle produces a 2-frame white circle flash (radius 8px, fading to 0) at the hinge anchor point. Basin fill milestones at 25%, 50%, 75% trigger a 300ms green (#5BC0BE brightened) stroke pulse on the basin outline. Contamination zone border pulses red (#FF4444) at 2Hz whenever any particle is inside it. Pooled particles render slightly larger (radius 4px) and more opaque than free-falling ones. Water surface in partially-filled basins undulates with a subtle sine wave (amplitude 2px, frequency 0.05) applied to the topmost pooled particle row.

## Palette
- Background: #0B132B (deep navy)
- Water particles: #5BC0BE (teal)
- Terrain, gates, walls: #3A506C (slate blue)
- HUD text, fill lines: #FFFFFF (white)
- Accent, timer highlight: #FF9F1C (amber)
- Contamination zone: #FF4444 (red)

## Type
- HUD (timer, fill percentages): JetBrains Mono, 14px, weight 400.
- Overlay titles (CLEARED, CONTAMINATED, SUPPLY EXHAUSTED): Outfit, 32px, weight 700.
- Score text: JetBrains Mono, 18px, weight 700.
- Load both fonts via Google Fonts `<link>` in `<head>`.

## Constraints
- Single HTML file, no external dependencies beyond Google Fonts CDN.
- Vanilla JavaScript only. No frameworks, no libraries.
- Canvas 2D context only. No WebGL.
- Web Audio API for sound effects (oscillator nodes only, no audio files).
- Must maintain 60fps with 400 active particles on a standard laptop.
- Single hardcoded level layout designed to be solvable but require 2–3 gate toggles minimum.
- Canvas sized to `window.innerWidth × window.innerHeight` with no scrollbars (`overflow: hidden` on body).
- All game state reset cleanly on restart.

## Acceptance criteria
- [ ] Clicking any gate causes visible rotation animation and redirects subsequent water flow within 500ms.
- [ ] Water particles accumulate in basins and do not disappear once pooled.
- [ ] Basin fill percentage updates in HUD as particles pool (visible numeric readout).
- [ ] Entering contamination zone for 2 cumulative seconds triggers immediate game-over with visual and audio feedback.
- [ ] 30-second countdown timer is displayed and decrements visibly.
- [ ] Filling all 3 basins to target triggers win state with score display.
- [ ] Game runs stably at 60fps with 300+ simultaneous particles.
- [ ] Restart button fully resets timer, particles, gate states, and basin fills.
- [ ] No scrollbars appear; canvas fills entire viewport.

## Motion
- entrance: source valve bursts open, 80 particles surge downward with radial velocity spread
- ambient: pooled water surface undulates via sine displacement; basin fill lines pulse softly
- interaction: click gate to toggle open/closed with 200ms eased rotation; particles deflect off gate normals instantly
