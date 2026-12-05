Build a single-HTML-file Canvas 2D game called **Kaskade** — a domino cascade placement puzzle where you arrange rigid-body dominoes to connect a start beacon to a goal beacon across static obstacles before time runs out.

## Core loop
Verb: place and orient dominoes on a grid-constrained field → Risk: mis-spaced or mis-angled dominoes break the chain-reaction path → Reward: watching a satisfying full cascade topple from start to goal with real angular momentum transfer → Reset: next level generates new obstacle layout, timer resets to 60s.

## Input map
- **Pointer-down**: spawn a ghost domino at cursor position.
- **Pointer-move while down**: drag ghost; ghost follows cursor with slight lag for tactile feel.
- **Scroll wheel (while ghost active)**: rotate ghost in 5° increments; display angle arc beneath ghost.
- **Pointer-up**: snap-place the domino with a brief elastic overshoot animation (scaleY bounces 1.0→1.08→1.0 over 120ms).
- **Spacebar**: trigger cascade — first domino near the start beacon receives an initial angular impulse and physics propagates.
- **R key**: reset current level (clear all placed dominoes, restart timer).

## Fail condition
After pressing spacebar, if the cascade propagation stops (no remaining domino within contact range of the last falling domino) before touching the goal beacon, the run fails. Display a red flash at the break-point domino and freeze the scene for 1.5s showing the gap visually with a dotted arc connecting the last fallen domino's tip to the nearest unfallen domino. Timer expiry also ends the run.

## Win / score rule
Win = cascade reaches the goal beacon (a pulsing diamond shape). Score = max(0, (30 − dominoes_used) × 100) + time_remaining_seconds × 10. Show score overlay with Zilla Slab numerals. Levels are sequential; clearing one loads the next with more obstacles.

## Entities on screen
1. **Player cursor ghost** (1): semi-transparent rectangle matching domino dimensions, tinted #FF6B35 at 40% opacity, with angle indicator arc.
2. **Placed dominoes** (up to 30 per round): thin rectangles ~8×40px rendered in #E8D5B7 with 1px #C4A77B border. Each has rigid-body state: angle, angular velocity, position. Toppling uses simplified torque-from-contact simulation — when one domino's tip crosses another's face, transfer angular momentum.
3. **Static walls/pits** (3–6 per level): solid dark rectangles (#1A1A2E fill, #C4A77B stroke) that block domino placement and stop propagation. Rendered with subtle cross-hatch pattern.
4. **Start beacon** (1): small circle at fixed left-side position, emits a soft #FF6B35 glow.
5. **Goal beacon** (1): pulsing diamond at right side; pulses faster when cascade is nearing it.
6. **HUD** (top bar): timer countdown (Source Sans 3, 14px), domino count used/30, level number, score. Minimal, no borders.

## Feedback juice
- **Domino falls**: motion-blur trail (3-frame fade) behind the rotating domino; small particle burst (5–8 circles, radius 1–3px, color #E8D5B7 fading to transparent over 300ms) at the base impact point. Low-frequency thud via Web Audio oscillator (80Hz, 60ms decay).
- **Chain complete**: golden ripple expands concentrically from goal beacon (ring stroke #FF6B35, expanding radius over 600ms, fading opacity). Ascending chime: three sine tones at 440/554/659Hz played sequentially over 400ms.
- **Gap detected (fail)**: red (#FF6B35 inverted to crimson) flash at break point, buzzer sound (120Hz square wave, 200ms). Screen does a single 2px horizontal shake.

## Constraints
- Single HTML file, no external assets except Google Fonts (Zilla Slab, Source Sans 3).
- Canvas 2D context only — no DOM overlays for game elements.
- requestAnimationFrame loop at 60fps target.
- Physics must be deterministic given same placements.
- Domino collision simplified to 2D rigid-body edge detection — no library required.
- All levels procedurally generated: ensure solvability by placing obstacles with guaranteed gaps ≤ 60px between valid placement zones.
- Viewport-fitted canvas, no scrolling.
- No landing page elements, no CTA buttons, no decorative hero sections.
