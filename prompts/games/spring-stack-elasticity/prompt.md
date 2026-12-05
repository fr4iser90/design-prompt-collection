# Coil Drop — Physics Stacking Toy

Build a single-HTML-file Canvas 2D game where the player drops weighted spheres onto a vertical tower of compressible spring platforms. Every impact sends damped-harmonic shockwaves through the stack. The tower is alive — it sways, wobbles, and can collapse.

## Core Loop
Move pointer horizontally → click to release a sphere from the top of the viewport → sphere falls under gravity, hits the topmost spring platform, compresses it per Hooke's law (F = −kx), and transfers impulse downward through the chain → if the stack stays balanced the height increases and score ticks up → next sphere spawns faster. Fail = sphere rolls off or tower tilts past threshold.

## Input
Pointer-X controls horizontal position of the suspended sphere (clamped to canvas width). Pointer-down / click releases the sphere. No keyboard required. Touch-compatible: touchmove for aim, touchend for release.

## Fail Condition
Run ends when ANY of these occur:
1. A stacked sphere's center passes beyond the base platform edge (rolls off).
2. Tower tilt angle exceeds 15° sustained for >1.5 seconds.
On fail: play collapse animation (spheres tumble with randomized angular velocity), flash red vignette, show final score overlay with "Tap to restart."

## Win / Score
Each level has a target-height line drawn across the canvas. Reach it to advance. You get 5 miss-lives (missed = sphere falls off without stacking). Score = (stable spheres stacked) × (remaining lives). Display score top-left in HUD. Levels increase sphere spawn speed and introduce wind gusts at level 3+.

## Entities
- **Suspended sphere** (1): follows pointer-X at y=40px, rendered as filled circle radius 18px, color #FFD166.
- **Falling/stacked spheres**: same visual, affected by gravity (g=600 px/s²), collide with spring surfaces, have mass 1.0, coefficient of restitution 0.3.
- **Spring platforms** (5–8 stacked vertically): each is a horizontal bar (width 120px, height 8px) connected to the one below via a spring (drawn as zigzag line). Spring constant k varies per platform (stiffer near base). Damping ratio ζ = 0.15.
- **Base platform** (1): fixed bar at bottom, width 160px, immovable.
- **Wind gusts** (level 3+): periodic horizontal force (sinusoidal, amplitude ramps over 2s) applied to all stacked spheres.

## Physics Rules
Simulate each spring as a 1D damped oscillator between two anchor points (platform centers). Use Verlet integration at fixed timestep (dt = 1/120s, render-interpolated). When a sphere lands on a platform surface, apply impulse = mass × velocity_downward to that spring's displacement. Propagate force to adjacent springs through coupling stiffness. Sphere resting on a platform moves with that platform's vertical oscillation. Horizontal drift accumulates from asymmetric impacts — this is what causes topple.

## Feedback Juice
- **Sphere lands**: spring compresses visibly (bar shifts down, zigzag shortens), emit a short tone via Web Audio API oscillator (frequency mapped to impact velocity: 120–440 Hz), duration 80ms.
- **Tower tipping**: screen-edge radial vignette pulses #EF476F at 2Hz while tilt >10°, low creak sound (filtered noise burst).
- **Stack milestone reached**: confetti particles (30, random hue, gravity-affected, 1.5s lifetime) + ascending three-note arpeggio.
- **Collapse**: all spheres detach, gain random angular velocity, fall off-screen over 1.2s.

## Palette & Type
Background: #1B1B1B. Springs/platforms: #06D6A0 (glow intensity scales with compression). Spheres: #FFD166. Danger indicators: #EF476F. HUD text: #F7FFF7. Display font: Archivo Black (score, level). Body/HUD labels: Work Sans 14px. Load both from Google Fonts CDN.

## Constraints
Single HTML file. Canvas 2D only — no libraries except optional Google Fonts link. Fixed-timestep physics loop decoupled from requestAnimationFrame rendering. All audio generated via Web Audio API (no external files). Must run at 60fps on mid-range hardware with ≤12 entities. Viewport-filling canvas, responsive resize. No external assets, no build step.

## Acceptance Criteria
- [ ] Game is playable end-to-end: start → drop spheres → stack or topple → score shown → restart.
- [ ] Springs visibly compress on impact and oscillate with exponential decay.
- [ ] Tower can topple realistically from asymmetric stacking.
- [ ] Wind gusts activate at level 3 and visibly push the stack.
- [ ] Score, lives, and level displayed in sparse HUD (top-left corner).
- [ ] Target-height line visible on canvas for current level.
- [ ] Collapse animation plays on fail state.
- [ ] No console errors; runs smoothly at 60fps.
