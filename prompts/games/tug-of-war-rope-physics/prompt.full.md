## Concept
Holdfast Tug is a physics-driven timing toy set in a mechanical workshop aesthetic. The player manipulates a tension-loaded cable anchored to a heavy iron block on the left wall. Holding builds force like winding a spring; releasing converts stored energy into a projectile launch aimed at a sliding receptacle on the opposite wall. The design centers on push-your-luck tension: more power means more risk of catastrophic failure. The visual language is industrial-minimal — dark steel backgrounds, warm rope colors shifting with stress, and crisp geometric HUD elements. Think of it as a precision instrument disguised as a game.

## Core loop
The player holds the pointer to increase rope tension (a value from 0 to 1+). While holding, they can adjust aim with horizontal mouse movement. Releasing the pointer fires the counterweight as a projectile whose initial velocity equals tension × maximum speed constant. The projectile arcs under gravity toward a socket that slides vertically on the right side. If the projectile enters the socket's hit radius, the level clears and the next socket appears faster. If tension exceeds 1.0 at any point, the rope snaps catastrophically and the run ends. After clearing eight progressively faster sockets, the player wins and sees their final score.

## Input
- **Pointer down** (mouse or touch): begins tension accumulation. Tension rises at 0.4 units per second (base rate, constant across levels). The tension bar on the left fills visibly.
- **Pointer move X** (while held): maps mouse horizontal delta from anchor center to a launch angle offset clamped to ±15 degrees. A faint dotted arc preview shows approximate trajectory.
- **Pointer up**: releases the counterweight. Projectile velocity vector = (cos(angle) × tension × MAX_SPEED, sin(angle) × tension × MAX_SPEED). MAX_SPEED = 800 px/s.
- No keyboard input required. Touch supported identically via pointer events.

## Fail / win
**Fail**: tension reaches or exceeds 1.0. The rope executes a snap animation (violent zigzag recoil over 400ms), screen shakes, red overlay pulses once, then a game-over card slides in from bottom showing final score and level reached. Tap/click restarts.

**Win**: clear socket #8. A victory card appears with final score, total tension efficiency percentage, and a decorative stamp animation (scale bounce from 2× to 1× with slight rotation).

**Score formula**: per hit, award floor(tension_released × speed_multiplier × 100). Speed multiplier for level N = 1.0 + (N-1) × 0.3. Maximum theoretical score ≈ 2800.

## Entities
1. **Anchor block**: static rectangle (60×80px) centered vertically on the left wall. Rendered as dark steel gray (#1C2333) with two bolt circles. Origin point for rope.
2. **Rope**: 20-segment polyline from anchor to counterweight rest position. At rest (tension=0), segments droop with catenary sag (gravity-offset quadratic bezier per segment). As tension increases, sag reduces linearly to zero at tension=0.7. Above 0.7, rope is perfectly straight. Stroke width 3px. Color interpolated: 0→#2A9D8F, 0.5→#F0E6D3, 1.0→#E63946 using HSL lerp.
3. **Counterweight**: filled circle radius 14px with three concentric ring details (lighter strokes). Mass represented visually by size. When launched, transitions to projectile mode with gravity applied (ay = 600 px/s² downward). Leaves a fading trail (last 10 positions, decreasing opacity).
4. **Socket**: rounded rectangle (44×24px, border-radius 6px) flush against right wall interior. Slides vertically bouncing off top/bottom margins. Speed = 120 × levelMultiplier px/s. Glows with outer shadow (#2A9D8F, blur 12px) pulsing at 1Hz. Hit zone = 22px radius from center.
5. **Tension bar**: vertical track on left edge (width 12px, height 60% viewport). Fill color matches rope color at current ratio. Threshold line at 100% marked with a thin #E63946 dash.
6. **Particles**: on snap — 8 sparks (#E63946, 3px circles, radial velocity, fade 500ms). On hit — 12 particles (#2A9D8F, mixed sizes 2-5px, upward bias, fade 400ms). On miss — 4 dust motes (#F0E6D3, slow drift, fade 600ms).
7. **HUD**: top-left corner. Level indicator ("LVL 3/8") in Oswald Bold 18px. Score below in Barlow Semi Condensed 14px. Both #F0E6D3 on dark.

## Feel
Every interaction has multi-channel feedback:
- **Tension build**: rope color shift provides continuous visual warning. Vibration frequency and amplitude scale with tension (sin wave at 4Hz, amplitude = tension × 3px). Subtle CSS-free canvas shake (translate canvas context by random ±1px when tension > 0.85).
- **Release**: counterweight detaches with a brief stretch animation (rope end overshoots by 8px then settles). Trail particles confirm launch.
- **Hit**: 100ms freeze-frame (skip render, maintain state). Socket flash white. Particle burst. Audio: OscillatorNode sine 150Hz, gain envelope attack 0ms decay 80ms.
- **Miss**: projectile hits ground/wall, bounces once with 0.3 restitution, dust particles. Audio: sine 80Hz, decay 60ms.
- **Snap**: violent multi-point oscillation on rope (each segment gets independent random displacement decaying over 400ms). Screen shake ±6px for 300ms. Full-screen red tint opacity 0.3 fading over 200ms. Audio: sawtooth 200Hz sweep to 60Hz over 150ms.
- **Level transition**: socket slides off-screen old position and new socket slides in from random edge over 500ms ease-out.

## Palette
- Background: #0D1117 (near-black blue)
- Primary text/UI: #F0E6D3 (warm cream)
- Danger/fail: #E63946 (vivid red)
- Success/accent: #2A9D8F (teal green)
- Steel/machine: #1C2333 (dark slate)
- Rope mid-state: blend between #2A9D8F and #F0E6D3

## Type
- **Display/HUD numbers**: Oswald Bold (weight 700). Load via Google Fonts link tag. Used for level counter, score digits, title screens.
- **Body/instructions**: Barlow Semi Condensed (weight 400). Used for tutorial hint text, game-over messages, subtitles.
- Minimum font size 12px for readability at all viewport sizes.

## Constraints
- Single .html file. All JS inline in a script tag. No modules, no npm, no external JS libraries.
- Canvas 2D context only. No WebGL, no SVG rendering.
- Responsive: canvas resizes to fill viewport maintaining aspect ratio awareness (recalculate positions on resize event).
- Google Fonts loaded via single link element (Oswald 700 + Barlow Semi Condensed 400).
- Web Audio API for all sound — no audio file assets.
- Performance budget: 60fps with fewer than 50 active entities (rope segments count as one entity logically).
- Pointer events (pointerdown, pointermove, pointerup) for cross-device compatibility.
- No external images, no data URIs for sprites — all shapes drawn procedurally.
- Game state machine: IDLE → WINDING → PROJECTILE → HIT/MISS/SNAP → (next level or game-over). States are mutually exclusive; no overlapping transitions except SNAP which interrupts WINDING.

## Acceptance criteria
- [ ] Player can complete all 8 levels from start to win screen without errors.
- [ ] Tension builds visibly over ~2.5 seconds from 0 to 1.0; releasing before 1.0 always fires.
- [ ] Exceeding tension 1.0 triggers snap animation, screen shake, and game-over within 500ms.
- [ ] Rope color visibly shifts from teal to red as tension increases — perceptible at a glance.
- [ ] Socket moves at distinguishably different speeds across levels (level 1 slow, level 8 fast).
- [ ] Score displays correctly and updates on each hit.
- [ ] Hit detection registers reliably (no phantom misses on visual overlap).
- [ ] All animations run smoothly at 60fps on a standard laptop browser.
- [ ] Works on both desktop (mouse) and mobile (touch) via pointer events.
- [ ] Game-over and win screens both appear correctly and allow restart via click/tap.
- [ ] No console errors on load or during gameplay.
- [ ] Oswald Bold and Barlow Semi Condensed fonts load and render in HUD.

## Motion
- entrance: rope unspools from center with slack catenary sag, counterweight dangles below anchor pivot
- ambient: rope segments vibrate at 4Hz amplitude proportional to current tension ratio (0→1)
- interaction: pointer-down winds tension linearly (rope straightens, hue shifts teal→red); pointer-release fires weight along catenary tangent vector; mouse-X during hold nudges aim ±15°
