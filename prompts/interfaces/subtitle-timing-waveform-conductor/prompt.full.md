## Concept

Timing Conductor is a focused subtitle timing adjustment tool built for post-production workflows. The core metaphor treats subtitle duration as a physical, tactile property: blocks of type stretch and compress like elastic material over an audio waveform, giving editors immediate visual feedback about whether timing feels tight or loose before they even scrub playback. The kinetic typography is not decoration — it is the primary readout of temporal tension. Brand identity is carried by the Cue Frame wordmark in the minimal chrome bar.

## Primary task

Adjust the start and end timing of subtitle entries by dragging their edges along a time axis, snapping to detected audio peaks for precise sync. One view, one job: reposition subtitle blocks relative to audio waveform peaks.

## States

- **Default:** Six demo subtitle blocks displayed in sequence on the subtitle track. Waveform band shows procedural audio visualization. Playhead rests at t=0. All blocks at full opacity with standard 1px border.
- **Selection:** User clicks a block. Selected block gains 2px solid #FF6B35 border. Unselected blocks reduce to 40% opacity. Selection persists until another block is clicked or Escape is pressed.
- **Empty:** No subtitle data loaded. Centered placeholder message in Space Mono: "No subtitles loaded" with sub-line "Drop an SRT file to begin." Both lines at reduced opacity.
- **Error:** File parse failure triggers a bottom-center toast: dark red background (#2A1520), red border (#FF3535), error message in Space Mono 13px. Toast auto-dismisses after 4 seconds with a fade-out.

## Palette

- Canvas background: #12131A — deep near-black with blue undertone
- Block surface: #1E1F2A — slightly lifted dark panel
- Primary ink: #F0EDE6 — warm off-white for all readable text
- Secondary ink: #F0EDE6 at 50% opacity — time markers, labels
- Accent: #FF6B35 — handles, playhead, waveform peaks, selection indicators, glow effects
- Error accent: #FF3535 — error states only, never used decoratively

No other colors permitted. No gradients except the ambient glow radial falloff.

## Type

- **Display / UI text:** Space Grotesk (Bold 700 for wordmark, Medium 500 for subtitle content in blocks). Loaded from Google Fonts.
- **Data / monospace:** Space Mono (400 for time markers, timestamps, status messages, empty/error states). Loaded from Google Fonts.
- Subtitle text in blocks: 15px Space Grotesk Medium, line-height 1.4, color #F0EDE6.
- Wordmark: 14px Space Grotesk Bold, letter-spacing 0.08em, color #F0EDE6.
- Time markers: 11px Space Mono, color #F0EDE6 at 50% opacity.
- Forbidden: Inter, Roboto, Arial, system-ui, Helvetica, any sans-serif fallback stack without explicit named faces.

## Layout

Full-viewport layout. Top chrome bar: 48px fixed height, background #12131A, containing Cue Frame wordmark flush-left with 24px padding and an 8px orange status dot. Below chrome: two-zone vertical split filling remaining height.

Zone 1 — Waveform Band: 35% of available height. Horizontal waveform rendered as vertical bars (SVG rect elements or positioned divs). Base bars at #F0EDE6 40% opacity. Peak bars (exceeding amplitude threshold) at #FF6B35 70% opacity. Time ruler along top edge: tick marks every 0.5s, labels every 1s in Space Mono 11px.

Zone 2 — Subtitle Track: 65% of available height. Scrollable vertically if many entries. Blocks arranged top-to-bottom with 8px vertical gap. Each block: background #1E1F2A, border 1px solid rgba(240,237,230,0.2), border-radius 6px, padding 10px 16px. Left edge: 3px wide vertical handle in #FF6B35 (start-time anchor). Right edge: identical handle (end-time anchor). Handles have cursor: col-resize.

Playhead: 2px vertical line spanning both zones, colored #FF6B35, draggable horizontally.

## Motion

1. **Entrance (page load):** Subtitle blocks animate in sequentially. Start state: width 0, overflow hidden, opacity 0. End state: calculated duration width, opacity 1. Duration 300ms per block, easing cubic-bezier(0.22, 1, 0.36, 1). Stagger: 80ms between consecutive blocks. Text inside fades in simultaneously.

2. **Ambient active glow:** Block containing the playhead position receives box-shadow: 0 0 12px rgba(255,107,53,0.3). Glow intensity pulses sinusoidally between alpha 0.2 and 0.4 over 1.2s period, ease-in-out. Phase resets on block change.

3. **Kinetic stretch on drag:** During edge-drag, each character in the block text is wrapped in an inline-block span. Character scaleX increases linearly with block stretch ratio, clamped between 0.7 and 1.6. On release, spring simulation runs per-character: damped harmonic oscillator (stiffness 180, damping 12, mass 1) driving scaleX back to 1.0 with visible overshoot. Animation runs at 60fps via requestAnimationFrame until convergence (delta < 0.001).

4. **Snap tension line:** While dragging within 12px of a waveform peak, a dashed line (1px, #FF6B35, dash-array 4 2, opacity 0.5) renders from block edge to peak x-position. Line vanishes on snap.

## Constraints

- Single HTML file. Inline styles and scripts only. Google Fonts CDN is the sole external dependency.
- No canvas API required. Use SVG or DOM elements for waveform rendering.
- Vanilla JavaScript preferred. No frameworks unless compiled to single file output.
- No emoji, no pill badges, no multi-layer shadows, no purple gradients, no glassmorphism, no backdrop-filter blur.
- Minimum supported viewport: 960px × 600px. Below 960px width, display centered message in Space Mono 14px: "Timing Conductor requires a wider viewport."
- Demo data: 6 subtitle entries with durations ranging 1.2s–4.8s, realistic dialogue text (no lorem ipsum). Procedural waveform: generate 200 random-amplitude bars with periodic clustering to simulate speech cadence.
- Cursor rules: col-resize on edge handles, pointer on blocks, grab on playhead.
- Keyboard: Tab cycles block focus, ArrowLeft/ArrowRight shifts focused block by 1/24s, Enter toggles selection, Escape deselects.
- All timing calculations assume 24fps frame rate. Display frame-accurate timestamps in HH:MM:SS:FF format.

## Acceptance criteria

- [ ] Page loads showing 6 subtitle blocks with entrance animation (staggered, width-expanding).
- [ ] Waveform band renders above subtitle track with visible peaks in #FF6B35.
- [ ] Dragging a block's left or right edge changes its width in real time.
- [ ] During drag, text characters visibly stretch horizontally (scaleX > 1 when expanding, < 1 when compressing).
- [ ] On drag release, characters spring back to normal width with overshoot (not instant snap).
- [ ] Block edges snap magnetically when within 12px of a waveform peak; dashed tension line appears during approach.
- [ ] Active block (containing playhead) shows pulsing orange glow.
- [ ] Playhead is draggable and updates active block in real time.
- [ ] Selecting a block applies 2px #FF6B35 border; unselected blocks dim to 40% opacity.
- [ ] Empty state displays correctly when no data is present.
- [ ] Error toast appears on parse failure and auto-dismisses after 4 seconds.
- [ ] Only Space Grotesk and Space Mono fonts are used — no Inter, Roboto, Arial, or system-ui anywhere.
- [ ] Color palette matches spec exactly: #12131A background, #F0EDE6 ink, #FF6B35 accent.
- [ ] Viewport below 960px shows the width requirement message.
- [ ] No decorative elements that don't serve the timing task — no card grids, no hero sections, no widget panels.
