# Pressure Hull Weld — Full Implementation Brief

## Concept
A precision arcade game set inside a deep-sea pressure vessel. The player controls a welding torch, sealing hairline fractures in a submarine hull before the surrounding ocean pressure overwhelms the structure. The fantasy is claustrophobic industrial competence: one steady hand against the crushing dark. The screen is the interior of the hull — dark steel plates (#0A1628) with visible seam lines waiting to be sealed. There is no scrolling, no camera movement, no environment beyond the hull wall itself. Tension comes entirely from the mechanical precision required: hold too short and the seal is incomplete (seam resets), hold too long and you blow through the plate (hull breach).

The aesthetic draws from industrial deep-sea engineering — riveted steel, pressure gauges, warning strobes — but expressed through minimal vector-style Canvas 2D rendering. Sparks are particle systems. The hull is geometry. The dread is atmospheric color and sound design, not elaborate art.

## Core loop
Verb: Hold pointer to grow a weld bead along a seam path. Risk: exceeding the seam endpoint causes overweld — heat builds past the material threshold. Reward: releasing within the tolerance window seals the seam cleanly, awarding score scaled by current depth tier. Reset: completing all seams at one depth advances to the next depth tier with harder parameters (faster effective fill rate, tighter tolerance). The full run consists of 5 depth tiers × 3 seams each. Between tiers, a brief interstitial animation shows the depth counter incrementing and the pressure gauge needle rising.

Each seam has a defined pixel-length on screen. The weld bead grows from left to right at a rate determined by the current depth tier's fill speed. The player watches the growing bead relative to the seam's visible endpoint markers and must release at the precise moment the bead reaches the end. This is a pure timing/hold-duration challenge — no aiming, no dodging, no secondary mechanics.

## Input
Pointer down (mousedown / touchstart): begins or continues the weld bead on the currently active seam. If no seam is active (between seams), this input triggers the next seam's start. Pointer up (mouseup / touchend): immediately halts weld bead growth. The system evaluates the bead length against the seam's target length. If within tolerance → clean seal. If beyond tolerance (+10% at depth 1, narrowing to +6% at depth 5) → overweld penalty. If below the seam's 50% mark → incomplete seal, seam resets to zero (no penalty, but time pressure implicitly increases as player retries). No keyboard bindings. No hover states. No drag mechanics beyond the initial pointer-down position which is ignored — only press/release duration matters.

## Fail / win
Fail condition 1 — Overweld: when the weld bead exceeds the seam endpoint by more than the current tier's tolerance percentage, an overweld event fires. Visual: seam flashes red, screen shakes 4px for 200ms, audio hiss burst plays. Mechanical consequence: hull integrity decreases by 1 point (from a maximum of 3). The failed seam resets to empty and must be re-welded. Fail condition 2 — Hull breach: when hull integrity reaches 0, the run ends immediately. Full-screen breach animation plays (red vignette, radiating cracks, deep rumble). Game-over summary appears showing final score, depth reached, and total perfect seams.

Win/score: there is no binary win state. The run concludes after successfully sealing all 3 seams at depth tier 5. Final score = Σ(seam_base × depth_multiplier × perfect_bonus). Seam base = 100 points. Depth multiplier = current tier number (1–5). Perfect bonus = ×1.5 if released within 5% of exact endpoint. Maximum possible score = 100 × (1+2+3+4+5) × 3 × 1.5 = 3,375 (if every seam is perfect). Score displays prominently on game-over screen.

## Entities
Player torch cursor: a 12px-diameter filled circle in #F5C842 with a soft glow (shadow blur 8px, same color). Positioned at the rightmost edge of the current weld bead. Follows the seam path horizontally — no free movement.

Seams: horizontal line segments spanning 40–70% of canvas width, vertically distributed with even spacing. Rendered as a dashed line in #1B998B at 30% opacity (unwelded guide). The welded portion renders as a solid 3px line that transitions from #E8453C (hot) near the torch tip to #1B998B (cooled) behind it. Start marker: small right-pointing triangle. End marker: diamond shape. Both in #F5C842 at 60% opacity.

HUD panel (top-left corner, 180×120px area): circular pressure gauge (arc from -135° to +135°, needle rotates based on depth tier), hull integrity display (three rectangular segments, filled #1B998B when intact, hollow/red when lost), depth counter (large Oswald Bold numerals showing current depth in meters: 200m, 400m, 600m, 800m, 1000m).

Marine snow particles: 40 instances of 1–2px white circles at 15–30% opacity, drifting downward at 0.3–0.8 px/frame with slight sinusoidal horizontal wobble. Purely decorative, non-interactive.

Spark particles: spawned at the torch tip during active welding, 8–12 per frame, velocity perpendicular to seam direction (±random spread), lifetime 300–500ms, color gradient from #F5C842 to #E8453C, size 1–3px, fade out over lifetime.

## Feel
Every interaction must feel weighty and physical despite being a single-button mechanic. The weld bead should have slight visual 'mass' — a subtle pulsing glow at its tip that intensifies the longer you hold. As the bead approaches the seam endpoint, add a barely perceptible vibration to the torch cursor (1px oscillation at 8Hz) as a subliminal 'almost there' cue.

Clean completion delivers instant gratification: white flash (80ms), expanding teal ring from the seam end point, satisfying low click (OscillatorNode, sine wave, 80Hz, gain envelope attack 0ms / decay 60ms). The cooled seam should visually 'settle' — a brief compression effect where the line thins slightly from 3px to 2px, suggesting solidified metal.

Overweld punishment must feel alarming but not frustrating: the red flash is sharp and sudden, screen shake disorients briefly, and the hiss sound evokes steam escaping. But the seam resets cleanly — no cascading failures, no hidden penalties. The player always knows exactly why they failed.

Depth transitions should feel like descending into greater danger: the background subtly darkens (can simulate with a very faint overlay), the pressure gauge needle moves higher, and a brief low-tone audio cue signals progression. The tightening tolerance window means later depths demand sharper reflexes without changing the fundamental mechanic — mastery through escalation, not complexity.

## Palette
Primary background: #0A1628 (abyss navy — never changes). Torch/highlight: #F5C842 (warm gold — all positive indicators, cursor, markers). Danger: #E8453C (alarm red — overweld, heat, warnings). Success/cool: #1B998B (teal green — completed seams, intact hull segments, ambient UI). White #FFFFFF used sparingly for flash effects and marine snow only. All colors must maintain sufficient contrast against #0A1628 — verify WCAG AA compliance for HUD text.

## Type
Display/numbers: Oswald Bold (weight 700) for depth counter, score values, and game-over title. Load from Google Fonts. Fallback: monospace. Labels/body: Barlow Condensed (weight 400) for HUD labels ('DEPTH', 'HULL', 'PRESSURE'), instructions, and game-over statistics. Load from Google Fonts. Fallback: sans-serif. Minimum rendered size: 14px for labels, 24px for primary numbers. Never use Inter, Roboto, or Arial.

## Constraints
Single self-contained HTML file. All rendering via Canvas 2D context. No external image/audio assets — all visuals procedural, all audio synthesized via Web Audio API. Game loop uses requestAnimationFrame with delta-time normalization. Responsive: canvas scales to fit viewport maintaining aspect ratio, minimum playable area 320×480px. Touch events and mouse events both mapped identically. State machine manages phases: idle → depth_entry → welding → seam_complete → depth_transition → game_over. Difficulty curve: fill speed multiplier per tier = [1.0, 1.15, 1.30, 1.45, 1.60]; tolerance window per tier = [±10%, ±9%, ±8%, ±7%, ±6%]. No localStorage, no networking, no analytics. No landing page chrome, no CTA, no branding outside the game canvas. Performance target: stable 60fps with all particle systems active on a mid-range smartphone.

## Acceptance criteria
□ Page loads directly into the game — no splash, no landing content, no download button
□ First pointer-down triggers depth-entry animation then presents first seam
□ Holding pointer grows weld bead visibly along seam from left toward right
□ Releasing pointer within tolerance marks seam as complete with white flash + teal ring
□ Holding past tolerance triggers red flash, 4px screen shake, integrity loss, seam reset
□ Three hull integrity segments visible in HUD, deplete correctly on overweld
□ Integrity reaching zero ends run with full-screen red vignette and crack animation
□ Completing 3 seams advances depth with gauge needle animation and darker ambiance
□ Score increments correctly: 100 × depth_tier × (1.5 if perfect else 1.0)
□ Perfect seams (release within 5% of endpoint) produce distinct enhanced feedback
□ After depth 5 completion, game-over screen shows total score and stats
□ All fonts render as Oswald Bold or Barlow Condensed — no fallback to system defaults visible
□ Background remains consistently #0A1628 throughout all game states
□ Spark particles emit during welding and fade naturally after release
□ Marine snow drifts continuously in background during all gameplay
□ Game maintains 60fps with simultaneous sparks, snow, and HUD rendering
□ Touch input works identically to mouse input on mobile viewports
□ Total code fits in a single HTML file under 50KB uncompressed

## Motion
- entrance: depth counter spins downward from 0 to target meters over 0.8s ease-out, screen tint shifts from neutral to deep blue as pressure gauge needle rises
- ambient: faint white particles drift slowly downward across canvas simulating marine snow, constant low-density descent with subtle horizontal wobble
- interaction: weld bead grows along active seam while pointer held — spark particles fly perpendicular in orange, seam glows #E8453C then cools to #1B998B on clean completion; release stops weld instantly
