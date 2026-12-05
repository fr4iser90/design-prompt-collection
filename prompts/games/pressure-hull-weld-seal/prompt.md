# Pressure Hull Weld — One-Screen Canvas Game

## Title / Fantasy
You are a deep-sea hull welder sealing fractures under crushing ocean pressure. Every second underwater is a countdown to catastrophic failure. Your torch is your only tool; your finger discipline is your only shield.

## Core Loop (verb → risk → reward → reset)
Hold pointer down to grow a weld bead along a seam → if you hold too long the bead overheats and breaches the hull → clean release earns score multiplied by current depth tier → complete all three seams at a depth to advance to the next tier (harder: faster seam fill rate, narrower tolerance window) → after five depths, run ends with final score.

## Input Map
Pointer down (mouse/touch start): initiates or continues welding on the currently active seam. Pointer up (mouse/touch end): stops weld immediately. No keyboard input. No other pointer states. The game starts on first pointer-down after a brief depth-entry animation.

## Fail Condition
Two fail paths: (1) OVERWELD — the weld bead length exceeds the seam's total length by more than 10%, triggering an immediate hull breach that costs one integrity point and resets the current seam. (2) HULL INTEGRITY DEPLETED — you start with 3 integrity points; each overweld costs one. When integrity hits zero, the run ends catastrophically with a full-screen breach animation.

## Win / Score Rule
Survive all 5 depth tiers × 3 seams = 15 total seams. Score formula: each clean seam awards base_points × depth_multiplier (depth 1 = ×1, depth 2 = ×2… depth 5 = ×5). Perfect seams (release within 5% of seam endpoint) earn an additional ×1.5 bonus multiplier on that seam. Maximum theoretical score is calculated and displayed on game-over. There is no 'win screen' — the run simply concludes after depth 5 with a summary showing total score, perfect seams, and remaining integrity.

## Entities On Screen
Player cursor: a small bright circle (#F5C842) representing the welding torch tip, positioned at the leading edge of the active weld bead. Seams: 1–3 horizontal lines per round rendered as dashed dark-teal guide paths; the welded portion fills solid left-to-right. Each seam has a visible start marker (small triangle) and end marker (diamond). HUD elements anchored top-left: pressure gauge (circular arc with rising needle), hull integrity bar (3 segment blocks), depth counter (numeric readout in Oswald Bold). Marine snow: ~40 tiny white circles drifting downward continuously at varying speeds.

## Feedback Juice
Clean seam completion: seam flashes white for 80ms, brief teal pulse ring expands from seam end, low-frequency click via OscillatorNode (80Hz, 60ms decay). Overweld: seam turns red (#E8453C), canvas shakes 4px amplitude for 200ms, white-noise hiss burst via AudioBufferSourceNode. Hull breach (integrity = 0): full-screen red vignette fades in over 400ms, crack lines radiate from the failed seam position using recursive line subdivision, deep rumble oscillator (40Hz sustained 800ms). Depth transition: brief black flash, new seam layout fades in, pressure gauge needle animates upward.

## Palette & Type
Background: #0A1628 (abyss navy). Primary accent (torch, highlights): #F5C842 (warm gold). Danger/overweld: #E8453C (alarm red). Success/cooling: #1B998B (teal green). HUD text: #F5C842 on semi-transparent dark panel. Display font: Oswald Bold for numbers and titles. Body/HUD labels: Barlow Condensed regular weight. Load both from Google Fonts. All text must remain legible against the dark background at all times — minimum contrast ratio 4.5:1.

## Constraints
Single HTML file. Canvas 2D only — no DOM game elements. requestAnimationFrame loop. Must be playable at any viewport size ≥ 320×480. Touch and mouse both supported. No external assets — all graphics drawn procedurally. Audio uses Web Audio API oscillators only (no files). Game state managed via a simple state machine object. Difficulty scaling: seam fill speed increases 15% per depth tier, tolerance window narrows from ±10% to ±6% over five tiers. The game must be beatable by a focused player on the first or second attempt — fair, not punishing.

## Acceptance Criteria
□ Game loads and shows depth-entry animation within 1 second
□ Pointer down starts weld growth on active seam
□ Releasing pointer within tolerance marks seam clean and advances
□ Holding past +10% triggers overweld: visual shake, integrity loss, seam reset
□ Integrity reaching 0 ends run with breach animation
□ Completing 3 seams advances depth tier with gauge animation
□ Score accumulates correctly with depth multipliers
□ Perfect seams (within 5%) show distinct feedback
□ HUD displays live pressure, integrity, and depth
□ All text uses Oswald Bold or Barlow Condensed
□ Background remains #0A1628 throughout
□ No landing page elements, no CTA buttons, no download prompts
□ Runs at stable 60fps on mid-range mobile device
