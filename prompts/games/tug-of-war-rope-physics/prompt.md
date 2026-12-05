Build **Holdfast Tug** — a single-viewport Canvas 2D physics toy where the player holds a rope under increasing tension and releases a counterweight into a moving target socket. The core fantasy is arm-wrestling a spring: every millisecond of hold adds power but risks catastrophic snap.

## Core loop
Verb: hold pointer-down to build tension in a rope anchored left-center. Risk: tension meter climbs linearly; exceeding 1.0 snaps the rope and ends the run. Reward: releasing at high-but-safe tension launches the counterweight farther and faster toward a socket that slides vertically on the right side of the screen. Reset: after each successful hit the socket respawns at a new Y position and moves faster; after each miss (weight lands outside socket radius) the socket resets to its original speed tier and the player retries the same level. Eight sockets must be cleared to win.

## Input map
- **Pointer down**: begins winding tension. Tension increases at a fixed rate (~0.4/sec base). A visual tension bar (vertical, left edge) fills proportionally.
- **Pointer move X while held**: offsets launch angle by up to ±15° from horizontal, shown as a faint dotted trajectory guide arc.
- **Pointer up**: releases. Counterweight flies along the computed tangent vector. Velocity magnitude = tension × maxSpeed. If tension > 1.0 at any frame during hold, the rope snaps immediately: whip-crack animation (rope recoils in a zigzag), screen shake 6px for 300ms, red flash overlay, then game-over panel fades in.

## Fail condition
Tension exceeds 1.0 → rope snap → run ends. No other fail state; missing the socket simply costs time and resets socket speed.

## Win / score rule
Clear all 8 sockets. Score = sum of (speed_multiplier × tension_at_release × 100) per hit. Speed multiplier starts at 1.0 and increases by 0.3 each level. HUD shows: Level (1–8), Score, Tension bar. On win, display final score with a "cleared" stamp animation.

## Entities
- **Anchor block** (static, left-center): dark rectangle with bolt detail. Rope originates here.
- **Rope**: rendered as 20-segment polyline between anchor and counterweight. At low tension segments have visible catenary sag (quadratic interpolation with gravity offset). At high tension segments straighten. Color interpolates from #2A9D8F (teal, safe) through #F0E6D3 (cream, caution) to #E63946 (red, danger) based on tension ratio.
- **Counterweight**: circle radius 14px, weighted texture (concentric rings). Attached to rope end. When launched, becomes a projectile with gravity (y-accel 600 px/s²) and no drag.
- **Socket**: rounded rect slot (40×20px) on the right wall, sliding vertically at speed = baseSpeed × levelMultiplier. Has a glow pulse when active. Hit detection: counterweight center within 22px of socket center.
- **Tension bar**: vertical bar on left edge, height = viewport height × 0.6. Fills bottom-to-top. Color matches rope color at current ratio.

## Feel
- Rope vibration: add sin(t × 4π) × tensionRatio × 2px perpendicular offset to each rope segment midpoint.
- Snap: play rapid oscillation on rope control points (whip effect), spawn 8 particle sparks (#E63946) at snap point, screen translate shake.
- Hit: socket flashes white for 100ms, spawns 12 particles in #2A9D8F, brief freeze-frame (100ms pause), satisfying thunk via oscillator (150Hz sine, 80ms decay).
- Miss: dull thud (80Hz, 60ms), small dust particles at landing point.

## Constraints
- Single HTML file, no external dependencies.
- Canvas 2D only, requestAnimationFrame loop.
- Viewport-fitted (responsive canvas resize).
- Font: Oswald Bold (Google Fonts CDN) for HUD numbers/labels, Barlow Semi Condensed for smaller text.
- Palette: background #0D1117, UI text #F0E6D3, danger #E63946, accent teal #2A9D8F, rope mid-tone cream.
- No audio files; use Web Audio API oscillators for feedback sounds.
- Target 60fps with ≤50 entities on screen.
- Must be fully playable start-to-finish in one viewport without scrolling.
