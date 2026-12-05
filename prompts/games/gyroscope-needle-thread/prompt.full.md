## Concept
Needle Gyro is a precision braking game set on a horologist's workbench. You face spinning gyroscope discs viewed top-down on a matte steel surface. Each disc has a needle sweeping from its center and a gold target arc etched on the rim. Your job: tap once to engage the brake at the perfect moment so the needle stops inside the arc. The tension comes from pure mechanical inertia — you cannot steer, only time a single intervention. As instruments progress, discs spin faster, arcs narrow, and wobble introduces unpredictability. The fantasy is delicate craftsmanship under pressure: one wrong tap shatters a jewel bearing worth hundreds.

## Core loop
Watch the spinning disc and anticipate where the needle will be when braking force takes effect (~0.8s deceleration with ease-out curve) → commit to a single tap → observe the needle sweep to rest → receive immediate feedback (gold flash for precision, crack for overshoot, dim for undershoot) → advance to the next instrument with increased difficulty parameters. Between rounds, a brief 1-second pause shows the score earned before the new disc spawns and begins spinning.

## Input
- **Pointer click / touch tap:** Engage brake on the currently spinning disc.
- **Spacebar:** Same as click/tap — accessible for keyboard players.
- **One input per round maximum.** Additional inputs during BRAKING state are ignored.
- **No hold mechanic.** The brake engages instantly on press and decelerates over a fixed duration determined by current RPM.
- **Start/restart:** Any input on the title screen or game-over screen begins/resets the run.

## Fail / win
**Per-round outcomes:**
- Needle stops within target arc → SUCCESS. Points awarded based on proximity to arc center (max 1000).
- Needle stops before reaching the arc (undershoot) → MISS. Zero points, no penalty to jewels, round advances.
- Needle passes through and stops beyond the arc (overshoot) → SHATTER. One jewel bearing destroyed. Round advances.

**Run-ending conditions:**
- 3rd jewel bearing shattered → GAME OVER. Show final score and instruments completed.
- All 10 instruments completed (regardless of misses) → VICTORY. Show final score, accuracy rate, and jewels remaining.

**Scoring formula:** For each successful stop, calculate angular distance from needle stop position to arc midpoint. Normalize: `score = Math.round((1 - distance/halfArcWidth) * 1000)`. Minimum score per success is 1 (edge of arc still counts).

## Entities
1. **Gyroscope disc** — Circle, radius 40% of canvas width. Filled with radial gradient from #16213E (center) to #1A1A2E (rim). Engraved tick marks every 30° in #EAEAEA at 20% opacity. Rotates clockwise at instrument-specific RPM. During high RPM, add subtle vibration offset (±1–3px random per frame).

2. **Needle** — Line from disc center to rim, 2px stroke #EAEAEA. Small filled circle (radius 6px) at pivot point. Rotates with disc. During braking, continues rotating but with decreasing angular velocity following ease-out: `ω(t) = ω₀ × (1 - t/T)²` where T = 0.8s.

3. **Target arc** — Sector of disc rim spanning the instrument's arc width. Filled #D4AF37 at 35% opacity. Stroke #D4AF37 solid, 3px. Position randomized per instrument but always fully within disc bounds.

4. **Jewel bearing indicators** — Three diamond shapes (rotated squares, 12px) in top-left corner. Intact = filled #D4AF37 with subtle glow. Shattered = outline only, #FF6B35 tint, with X overlay.

5. **Instrument counter** — Top-right, Source Sans 3, 16px, #EAEAEA at 70%. Format: "INSTRUMENT 3/10".

6. **Spin-speed ring** — Concentric ring outside disc, thickness scales from 1px (lowest RPM) to 6px (highest). Color #D4AF37 at 25% opacity. Pulses subtly with rotation.

7. **Score popup** — Appears briefly (1.5s fade) near arc on successful stop. Shows points earned in Playfair Display SC, 24px, #D4AF37.

## Feel
The game must feel tactile and mechanical. Every interaction should communicate weight and precision:

- **Perfect stop (within 20% of arc center):** Gold particles (8–12 small circles) radiate outward from arc midpoint. Disc does a quick scale bounce (1.0 → 1.04 → 1.0 over 200ms). Web Audio: sine wave 880Hz, gain envelope attack 10ms, decay 150ms. Brief golden glow on entire arc (opacity spike to 80% then fade).

- **Good stop (in arc, not perfect):** Teal (#4ECDC4) pulse travels along needle from center to tip over 150ms. Web Audio: white noise buffer, 50ms, low-pass filtered at 2000Hz, gain 0.3.

- **Undershoot (miss):** Entire disc dims to 50% opacity for 500ms. Subtle camera shake (canvas translate ±2px, 3 oscillations over 200ms). Web Audio: low sine 100Hz, 100ms, gain 0.2.

- **Overshoot (shatter):** Red-orange (#FF6B35) particle burst (15–20 particles) from needle tip position. Radial crack lines (5–7 lines from impact point) drawn over disc for 1.2s then fade. Web Audio: sawtooth 120Hz, 300ms, distortion via waveshaper. Jewel icon animates: scale up 1.2x then crack apart (two halves separate slightly).

- **Braking phase:** Add faint motion blur trail behind needle (3–4 ghost positions at decreasing opacity). Disc emits subtle friction particles (tiny gray dots scattering tangentially from rim).

## Palette
- **Background:** #1A1A2E (deep navy-black, workbench surface)
- **Disc surface:** #16213E (slightly lighter navy, metallic feel)
- **Gold accent:** #D4AF37 (target arc, perfect feedback, jewel icons, score text)
- **Danger/fail:** #FF6B35 (shatter effects, cracked jewels, warning states)
- **Neutral/light:** #EAEAEA (needle, tick marks, HUD text)
- **Secondary background:** #16213E (used for HUD panel backgrounds if needed)

All colors chosen for maximum contrast on dark background. Gold vs navy provides clear target visibility. Orange-red pops against everything else for failure states.

## Type
- **Display/Header:** Playfair Display SC (Google Fonts). Used for: game title, final score number, "PERFECT" / "SHATTERED" callout text. Weight: 700. Size: 28–36px for headers.
- **Body/HUD:** Source Sans 3 (Google Fonts). Used for: instrument counter, score popups, instructions, game-over stats. Weight: 400/600. Size: 14–18px.
- **Fallback:** Georgia for display, system-ui for body. Never use Inter, Roboto, or Arial.
- **Readability:** All HUD text minimum 14px rendered size. Ensure 4.5:1 contrast ratio against background.

## Constraints
- Single HTML file, no external dependencies except Google Fonts CDN link.
- Canvas 2D context only. No WebGL, no SVG overlays, no DOM-based game elements.
- requestAnimationFrame for render loop. Delta-time based animation for consistency.
- Web Audio API for all sounds. No audio files. Create oscillators and noise buffers programmatically.
- Canvas scales responsively: maintain square aspect ratio, fit within viewport with padding. Use CSS `object-fit` or manual resize calculation.
- State machine with explicit states: TITLE, SPINNING, BRAKING, RESOLVED, ROUND_PAUSE, GAME_OVER, VICTORY.
- No physics engine. Manual angle/velocity calculations.
- Target frame rate: 60fps. Graceful degradation to 30fps acceptable but must remain playable.
- Total code should be implementable by a mid-level JS developer in 4–6 hours.
- Mobile-friendly: touch events handled, no hover-dependent mechanics.

## Acceptance criteria
- [ ] Game loads and displays title screen with "Tap to begin" prompt.
- [ ] First input transitions to SPINNING state with instrument 1 active.
- [ ] Disc rotates visibly at approximately 90°/s for instrument 1.
- [ ] Target arc is clearly distinguishable from disc surface (contrast check passes).
- [ ] Tap during SPINNING triggers BRAKING state with visible deceleration.
- [ ] Deceleration uses ease-out curve (not constant speed reduction).
- [ ] Needle landing inside arc triggers SUCCESS with appropriate feedback (gold flash or teal pulse).
- [ ] Needle stopping before arc triggers MISS with dim feedback.
- [ ] Needle passing beyond arc triggers SHATTER with particle burst and crack overlay.
- [ ] Jewel bearing count decreases visually on each shatter.
- [ ] Third shatter immediately transitions to GAME_OVER state.
- [ ] Completing instrument 10 transitions to VICTORY state.
- [ ] Final score accumulates correctly across multiple rounds.
- [ ] Difficulty increases noticeably between instruments 1, 5, and 10.
- [ ] Wobble effect is visible on instruments 4+.
- [ ] All audio cues play without errors (no missing AudioContext issues).
- [ ] No console errors or warnings during full playthrough.
- [ ] Game runs smoothly at 60fps on a standard laptop browser.
- [ ] Touch input works on mobile devices.
- [ ] Canvas resizes correctly on window resize without breaking layout.

## Motion
- entrance: gyroscope disc scales up from center with metallic sheen sweep, settles into idle rotation at base RPM
- ambient: micro-vibration wobble increases with RPM, dust motes scatter off rim at higher speeds
- interaction: tap to apply brake — disc decelerates with easing curve, needle sweeps across dial face; overshoot shatters jewel bearing with radial crack overlay
