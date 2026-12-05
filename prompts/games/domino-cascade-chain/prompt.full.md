## Concept
Kaskade is a single-screen domino cascade placement puzzle. The player arranges physical dominoes across an obstacle-laden field to create a chain reaction from a start beacon to a goal beacon. The fantasy is precise spatial reasoning under time pressure — austere geometric beauty, not cartoonish gadgetry. Think of the satisfaction of a perfectly spaced row of dominos but as a game mechanic where every millimeter of spacing and every degree of angle matters. The aesthetic is warm sand tones against deep navy, evoking a high-end architectural model rather than a children's toy.

## Core loop
The player enters a level seeing the start beacon (left), goal beacon (right), and 3–6 static obstacle blocks scattered between them. They have 60 seconds. Using pointer input they place up to 30 dominoes, each rotatable via scroll wheel. Placement is constrained: dominoes cannot overlap obstacles or other dominoes. Once satisfied with their arrangement, the player presses spacebar to trigger the cascade. The first domino adjacent to the start beacon receives an angular impulse. If its tip contacts the next domino's face, angular momentum transfers and that domino begins to fall, continuing the chain. If the cascade reaches the goal beacon, the player wins and scores points based on efficiency (fewer dominoes = higher score) and time remaining. If the cascade breaks before reaching the goal, the run fails — the break point flashes red and the scene freezes.

## Input
- Pointer-down: spawn ghost domino at cursor.
- Pointer-move (button held): drag ghost freely across canvas.
- Scroll wheel (ghost active): rotate ghost in 5° increments clockwise/counterclockwise. A small arc indicator shows current angle.
- Pointer-up: commit placement. Ghost snaps to final position with elastic overshoot animation (120ms, scaleY peaks at 1.08). Domino is now part of the static placed set.
- Spacebar: initiate cascade phase. Input locked during cascade. First eligible domino (closest to start beacon) receives initial angular velocity of 4 rad/s.
- R: hard-reset current level — clears all placed dominoes, resets timer to 60s.
- No keyboard movement needed; all placement is pointer-driven.

## Fail / win
**Fail conditions** (either ends the run):
1. Timer reaches 0 before spacebar is pressed.
2. After spacebar, cascade propagation halts without touching the goal beacon. Detection: if the last actively falling domino's tip does not intersect any other standing domino's bounding box AND does not intersect the goal beacon hitbox, cascade is dead. Freeze frame after 500ms delay, highlight break point with red circle and dotted line to nearest standing domino.

**Win condition**: cascade propagation causes any domino's tip to enter the goal beacon's circular hitbox (radius 20px around beacon center). Trigger success sequence immediately.

**Score formula**: (30 − dominoes_placed) × 100 + floor(time_remaining) × 10. Minimum score on win = 0. Display in HUD using Zilla Slab.

## Entities
1. **Ghost domino** (1): Rectangle 8×40px. Fill: #FF6B35 at alpha 0.4. Border: dashed 1px #FF6B35. Angle arc drawn as 30px-radius arc below center in same color at alpha 0.6. Follows cursor with 80ms lerp for weight feel.
2. **Placed dominoes** (max 30): Rectangle 8×40px. Fill: #E8D5B7. Border: 1px solid #C4A77B. State object per domino: { x, y, angle, angularVelocity, fallen, pivotX, pivotY }. When falling, pivot is the bottom edge corner opposite to fall direction. Rendering during fall applies perspective foreshortening (reduce height proportionally to cos(angle)).
3. **Obstacles** (3–6 per level): Rectangles of varying size (20–80px wide, 20–120px tall). Fill: #1A1A2E. Stroke: 1px #C4A77B. Cross-hatch overlay: diagonal lines at 45°, 8px spacing, color #C4A77B at alpha 0.3. Block placement and cascade propagation.
4. **Start beacon**: Circle, radius 12px, positioned at (60, canvas_height/2). Glow effect: radial gradient from #FF6B35 to transparent, radius 30px. Pulses gently (opacity 0.6→1.0 over 1.5s cycle).
5. **Goal beacon**: Diamond (rotated square), side 16px, positioned at (canvas_width − 60, canvas_height/2 ± random offset). Pulse rate increases as cascade progresses (base period 2s, accelerates to 0.3s when last domino is within 100px).
6. **Particles**: On each domino impact — 6 circles, random radius 1–3px, color #E8D5B7, velocity outward from impact point, lifetime 300ms, gravity applied (vy += 0.15/frame).
7. **HUD**: Top-left aligned. Timer: "42s" in Source Sans 3 14px #F5F5F5. Domino counter: "12/30" same style. Level: "Level 3" same style. Score: shown only on win/fail overlay.

## Feel
Every interaction must communicate weight and consequence. The ghost domino lags slightly behind the cursor (lerp factor 0.15 per frame) giving it perceived mass. On placement, the elastic overshoot (scaleY 1.0→1.08→1.0 over 120ms with ease-out) signals commitment. During cascade, each domino's fall is accompanied by:
- Motion blur: previous 3 frames rendered at decreasing opacity (0.3, 0.2, 0.1) behind the current frame.
- Particle burst at base: 6 particles ejected horizontally away from fall direction, colored #E8D5B7, fading over 300ms with downward gravity.
- Audio: 80Hz sine oscillator, gain envelope 0.3→0 over 60ms, triggered on each domino hitting another or the ground plane.
On cascade completion: golden ripple ring from goal (stroke #FF6B35, 2px, radius grows 0→200px over 600ms, opacity 1→0). Chime: three sequential sine tones (440, 554, 659 Hz) each 130ms with 20ms gaps.
On fail: crimson flash (full-canvas overlay at alpha 0.15, 100ms on/off twice). Buzzer: 120Hz square wave, 200ms. Single 2px horizontal screen shake (offset alternates ±2px over 6 frames).

## Palette
- Background: #1A1A2E (deep navy)
- Domino faces: #E8D5B7 (warm sand)
- Accent/interactive: #FF6B35 (burnt orange)
- Text/HUD: #F5F5F5 (off-white)
- Borders/secondary: #C4A77B (muted gold)
No other colors permitted. Gradients derived only from these five values.

## Type
- Display/HUD headers/score numbers: **Zilla Slab** (Google Fonts). Weight 700 for score, 400 for labels.
- Body/timer/counter text: **Source Sans 3** (Google Fonts). Weight 400, size 14px.
- Fallback stack: 'Zilla Slab', 'Georgia', serif | 'Source Sans 3', 'Segoe UI', sans-serif.

## Constraints
- Single .html file. Inline all CSS and JS.
- Load fonts via Google Fonts link tag only.
- Canvas 2D context exclusively — zero DOM elements for game rendering (HUD may use positioned divs overlaid on canvas if cleaner, but game entities must be canvas-drawn).
- requestAnimationFrame loop, targeting 60fps. Use delta-time normalization for physics consistency.
- No external JS libraries — implement simplified 2D rigid-body toppling manually (edge intersection test for contact, torque transfer approximation).
- Canvas sized to viewport (window.innerWidth × window.innerHeight), no scrollbars.
- Procedural level generation: place obstacles randomly but validate that a solvable path exists (flood-fill check ensuring gaps between obstacles never exceed 55px — maximum effective domino reach at default orientation).
- Deterministic physics: same placements always produce same cascade result.
- No images, no SVG files, no audio files — all visuals drawn procedurally, all audio synthesized via Web Audio API oscillators.

## Acceptance criteria
- [ ] Game loads and displays a playable level within one viewport with no scrolling.
- [ ] Player can place at least 5 dominoes via pointer-down/move/up cycle.
- [ ] Scroll wheel visibly rotates the ghost domino in 5° increments with angle arc displayed.
- [ ] Pressing spacebar initiates cascade; at least 3 consecutive dominoes topple sequentially with visible angular rotation.
- [ ] Cascade correctly stops when no adjacent domino exists (gap > 55px at current angle).
- [ ] Reaching the goal beacon triggers win state with score calculation displayed.
- [ ] Timer counts down from 60 and expires to trigger fail state.
- [ ] Obstacles block both placement and cascade propagation.
- [ ] At least 3 distinct levels load sequentially with different obstacle configurations.
- [ ] Web Audio produces audible thud on domino impact and chime on win.
- [ ] Visual feedback (particles, motion blur, ripple, flash) renders on respective events.
- [ ] R key resets the current level completely.
- [ ] No console errors during 60 seconds of gameplay.
- [ ] All five palette colors are used; no stray colors appear.

## Type pairing
Zilla Slab + Source Sans 3


## Motion
- entrance: placed dominoes drop with staggered rotation settling into idle micro-sway (±0.5° oscillation)
- ambient: faint vibration ripple travels through placed chain every 3s as a warm glow pulse
- interaction: pointer-down spawns ghost domino; scroll-wheel rotates; release snaps with elastic overshoot; spacebar fires cascade wave
