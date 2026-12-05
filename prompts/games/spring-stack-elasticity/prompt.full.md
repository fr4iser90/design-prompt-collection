# Coil Drop — Full Design Brief

## Concept
A physics stacking toy built entirely around Hooke's-law spring simulation. The player drops weighted spheres onto a vertical tower of spring-connected platforms. Unlike static stacking games, every impact creates propagating oscillations — the tower breathes, sways, and reacts. The core fantasy is managing dynamic instability: you're not just placing blocks, you're damping vibrations in real time by choosing where to land your next sphere. The aesthetic is minimal and tactile — dark background, glowing green springs, warm gold spheres — evoking a precision lab instrument rather than a cartoon.

## Core Loop
Verb: aim and release a sphere from above the tower. Risk: the impact sends shockwaves through the spring chain; asymmetric placement introduces lateral drift that compounds. Reward: a successfully stabilized sphere increases stack height toward the target line, advancing the level. Reset: on collapse or life depletion, tap to restart with fresh springs and an empty tower. Each successive level tightens timing (faster spawn cadence) and adds environmental forces (wind gusts from level 3 onward), escalating tension without changing the fundamental mechanic.

## Input
- **Pointer-X / touchmove**: positions the suspended sphere horizontally along the top of the canvas. Clamped to canvas bounds minus sphere radius.
- **Click / pointer-down / touchend**: releases the sphere. It detaches from the cursor and falls under gravity.
- No keyboard bindings. No multi-touch required. Input latency must be <1 frame.

## Fail / Win
**Fail triggers** (any one ends the run):
1. Any previously-stacked sphere's center X-coordinate exits the base platform's horizontal span (sphere rolls off).
2. The cumulative tower tilt (measured as angle of the line from base-center to topmost-platform-center) exceeds 15° continuously for 1.5 seconds.
On fail: freeze gameplay input, play collapse animation (all spheres receive random horizontal velocity ±200px/s and angular velocity ±4rad/s, fall under gravity for 1.2s), pulse red vignette, then display score overlay with restart prompt.

**Win condition**: reach the target-height line (a dashed horizontal line at a Y-position corresponding to N stacked spheres, where N increases per level). Reaching it advances to the next level: springs reset stiffer, target line rises, spawn timer decreases by 15%.

**Score formula**: score = (total spheres successfully stacked across all levels) × (remaining lives). Lives start at 5; lose one each time a sphere misses the tower entirely (falls past the base without landing on any platform).

## Entities
| Entity | Count | Behavior |
|--------|-------|----------|
| Suspended sphere | 1 | Follows pointer-X at y=40. Radius 18px. Color #FFD166. |
| Falling sphere | 0–1 active | Gravity 600px/s². Collides with topmost spring surface. Restitution 0.3. Mass 1.0. |
| Stacked spheres | 0–∞ (capped at 20) | Ride their platform's vertical oscillation. Accumulate horizontal drift from asymmetric impulses. |
| Spring platforms | 5–8 | Horizontal bars (120×8px). Connected vertically by springs. Each spring: k = 200 + 80×(index from base), ζ = 0.15. Drawn as zigzag (6 segments). Glow color #06D6A0, opacity proportional to compression ratio. |
| Base platform | 1 | Fixed bar (160×10px) at bottom. Immovable anchor. |
| Wind force | Level 3+ | Sinusoidal horizontal acceleration on all stacked spheres. Period 3s. Amplitude ramps linearly over 2s after each level transition. Max accel 80px/s². |
| Confetti particles | Burst of 30 | On milestone. Random hue, size 4–8px, gravity-affected, fade over 1.5s. |

## Feel
The entire experience should communicate weight and elasticity. Springs compress visibly — the zigzag geometry shortens and the platform bar translates downward. Oscillation decays naturally over ~2 seconds (underdamped). Impacts produce a satisfying pitch-bend tone: higher velocity = higher frequency (mapped 120–440Hz), short 80ms envelope with slight reverb tail. When the tower enters danger territory (>10° tilt), a red vignette (#EF476F) pulses at the screen edges at 2Hz, paired with a low filtered-noise creak. Milestone achievement fires a bright confetti burst and a three-note ascending arpeggio (C5-E5-G5, 100ms each). Collapse is dramatic but brief — spheres scatter convincingly over 1.2s before the overlay appears. The overall feel is closer to a precision physics sandbox than an arcade game: deliberate, tactile, slightly tense.

## Palette
- Background: `#1B1B1B` (near-black, reduces eye strain, makes glows pop)
- Primary accent (spheres, highlights): `#FFD166` (warm gold)
- Secondary accent (springs, platforms, success): `#06D6A0` (mint green)
- Danger/fail: `#EF476F` (coral red)
- Text/HUD: `#F7FFF7` (off-white)
No gradients on gameplay elements. Flat fills with subtle glow (shadowBlur on springs only).

## Type
- **Display**: Archivo Black — used for score number, level indicator, and overlay titles. Loaded from Google Fonts.
- **Body/HUD**: Work Sans 14px regular — used for labels ("LIVES", "LEVEL", "SCORE"). Loaded from Google Fonts.
- Fallback stack: `'Archivo Black', sans-serif` and `'Work Sans', sans-serif`.

## Constraints
- Single `.html` file, self-contained. Only external dependency allowed: Google Fonts `<link>` tag.
- Rendering: Canvas 2D context only. No WebGL, no DOM-based game objects.
- Physics: fixed-timestep Verlet integration at dt = 1/120s. Render loop uses requestAnimationFrame with interpolation between physics states.
- Audio: Web Audio API oscillators and noise buffers only. No external audio files.
- Performance budget: ≤12 simultaneous rigid bodies, 60fps on mid-range laptop.
- Responsive: canvas fills viewport, resizes on window resize event, maintains aspect ratio with letterboxing if needed.
- No external images, sprites, or data URIs.
- No frameworks or libraries (vanilla JS only).

## Acceptance Criteria
- [ ] Opening the HTML file starts the game immediately — no menu, no loading screen beyond font load.
- [ ] Pointer moves the suspended sphere; click/tap releases it with visible gravity fall.
- [ ] On impact, the top spring platform visibly compresses and oscillates with exponential decay over ~2s.
- [ ] Oscillation propagates downward through the spring chain (lower platforms react with delay).
- [ ] Asymmetric stacking causes measurable lateral drift; tower can topple from bad placement alone.
- [ ] Fail state triggers within 1.5s of exceeding 15° tilt or when a sphere rolls off.
- [ ] Collapse animation shows spheres tumbling with rotation before score overlay.
- [ ] Score overlay displays final score and responds to tap/click for restart.
- [ ] Target-height dashed line is visible on canvas at all times.
- [ ] Wind gusts are active from level 3 and visibly displace the stack.
- [ ] HUD shows score, lives remaining, and current level in top-left corner using specified fonts/colors.
- [ ] Red vignette pulses when tilt exceeds 10°.
- [ ] Confetti burst and arpeggio fire on reaching the target line.
- [ ] Runs without console errors at consistent 60fps.

## Motion
- entrance: springs compress and settle with damped harmonic oscillation on load
- ambient: tower sways gently with decreasing amplitude; springs glow proportional to compression ratio
- interaction: pointer-X positions drop column; click releases sphere which falls, compresses top spring, transfers momentum down stack
