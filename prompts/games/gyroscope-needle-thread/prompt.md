Build a single-HTML-file Canvas 2D game called Needle Gyro. The entire game fits one viewport (centered, max 600×600 play area). No external assets, no libraries beyond vanilla JS.

**Concept:** You are a horologist arresting spinning gyroscope discs on a matte steel bench. Each round a disc spins clockwise at a set RPM. A needle extends from the center like a clock hand. A gold-highlighted target arc sits somewhere on the dial rim. You get exactly one tap per round to engage the brake. The disc decelerates over ~0.8 seconds with an ease-out curve. Where the needle stops determines your outcome.

**Core loop:** Watch disc spin → time your single tap → disc brakes and needle sweeps to rest → check if needle landed in target arc → score or fail → next instrument is faster/narrower.

**Input map:** Pointer click, touch tap, or Spacebar. One input per round. No hold, no double-tap. The tap triggers brake engagement instantly.

**Fail condition:** If the needle stops outside the target arc, it counts as a miss. Undershoot (stopped before reaching arc) = zero points for that instrument but you continue. Overshoot (needle passed through and beyond the arc) = jewel bearing shatter. You have 3 jewel bearings. Shatter all 3 and the run ends immediately. Show remaining bearings as small diamond icons in the top-left HUD.

**Win / score rule:** Complete 10 instruments successfully (needle lands in arc at least once per instrument). Score = sum of precision bonuses per successful stop: distance-from-arc-center inverted and multiplied by 1000, rounded. Perfect dead-center = 1000 pts. Edge of arc ≈ proportional fraction. After instrument 10, show final score screen with total and accuracy percentage.

**Entities on screen:**
- 1 gyroscope disc: circle with engraved tick marks every 30°, subtle metallic gradient fill (#16213E to #1A1A2E)
- 1 needle: thin line from center to rim, color #EAEAEA, with small counterweight circle at pivot
- 1 target arc: highlighted sector on outer rim, filled #D4AF37 at 40% opacity, bordered by solid gold stroke
- Jewel bearing HUD: 3 diamond shapes top-left, filled #D4AF37 when intact, dark outline when shattered
- Spin-speed indicator: subtle ring around disc whose thickness grows with RPM
- Instrument counter: top-right text showing current/total (e.g., "3 / 10")

**Difficulty progression (10 instruments):**
- Instruments 1–3: RPM 90°/s, target arc 40° wide, no wobble
- Instruments 4–6: RPM 150°/s, target arc 25° wide, slight pre-spin wobble (±5° oscillation)
- Instruments 7–9: RPM 220°/s, target arc 15° wide, moderate wobble (±10°), target arc position randomized further from start
- Instrument 10: RPM 300°/s, target arc 10° wide, heavy wobble (±15°), arc placed randomly

**Feedback juice:**
- Perfect stop (within 20% of arc center): gold flash radiating from arc, crystalline sine-wave chime via Web Audio oscillator (880Hz, 150ms decay), disc locks with brief magnetic snap visual (scale bounce 1.0→1.05→1.0)
- Good stop (in arc but not perfect): teal pulse along needle, soft click sound (white noise burst 50ms)
- Miss/undershoot: dull thud, needle dims to gray, brief shake of disc
- Overshoot/shatter: red-orange particle burst from needle tip, radial crack lines overlay on disc for 1 second, grinding buzz oscillator (120Hz sawtooth, 300ms), jewel bearing icon cracks and fades

**Palette:** Background #1A1A2E, disc surface #16213E, gold accents #D4AF37, danger #FF6B35, needle/text #EAEAEA. HUD elements use #EAEAEA at 70% opacity.

**Type:** Playfair Display SC for title/score headers (load via Google Fonts). Source Sans 3 for HUD numbers and instructions. Minimum readable size 14px.

**Constraints:** Single HTML file. Canvas 2D only. requestAnimationFrame loop. No images, no audio files (use Web Audio API oscillators/noise). Responsive: scale canvas to fit viewport while maintaining square aspect ratio. Must be playable start-to-finish in under 3 minutes. State machine: IDLE → SPINNING → BRAKING → RESOLVED → NEXT_ROUND or GAME_OVER.

**Acceptance criteria:**
- Game starts on first user interaction (click/tap/space)
- Disc visibly rotates at correct RPM per instrument level
- Brake deceleration feels physical (ease-out, not linear)
- Target arc is clearly visible with sufficient contrast against disc
- All three feedback types trigger correctly based on needle position
- Jewel bearing counter decrements on overshoot
- Run ends after 3rd shatter OR after completing 10 instruments
- Final score displays accurately
- No console errors
- Runs at 60fps on mid-range hardware
