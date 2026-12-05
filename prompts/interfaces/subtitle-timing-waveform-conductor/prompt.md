**Build a single-file HTML tool called Timing Conductor (brand wordmark: Cue Frame) — a subtitle timing adjustment interface for post-production editors.**

## Layout Architecture

The entire view is one horizontal workspace. No sidebar navigation, no marketing header, no dashboard widgets. The top chrome bar (48px tall, background #12131A) contains only the Cue Frame wordmark set in Space Grotesk Bold at 14px letter-spacing 0.08em, positioned flush-left with 24px padding. A small orange (#FF6B35) dot sits 8px to the right of the wordmark as a status indicator.

Below the chrome, the main canvas fills the remaining viewport height and width. It is divided into two vertically stacked zones:

1. **Waveform Band** (upper zone, 35% of canvas height): A horizontal audio waveform rendered as filled vertical bars against the dark background. Bars are drawn in #F0EDE6 at 40% opacity for the base signal, with peaks exceeding a threshold highlighted in #FF6B35 at 70% opacity. The waveform scrolls horizontally if the timeline exceeds viewport width. Time markers appear every second along the top edge of this band in Space Mono 11px, color #F0EDE6 at 50% opacity.

2. **Subtitle Track** (lower zone, 65% of canvas height): Horizontal draggable blocks representing individual subtitle entries. Each block's width maps proportionally to its duration relative to the visible time range. Blocks are arranged vertically in sequence with 8px gaps between them. Each block displays its subtitle text in Space Grotesk Medium at 15px, color #F0EDE6, inside a container with a 1px solid border (#F0EDE6 at 20% opacity) and 6px border-radius. The block background is #1E1F2A. On the left edge of each block, a thin 3px vertical drag handle in #FF6B35 indicates the start-time anchor. On the right edge, a matching handle marks end-time.

A thin horizontal playhead line (2px, #FF6B35) traverses both zones vertically, positioned according to current playback time. It can be dragged horizontally to scrub.

## Interaction Model

**Dragging block edges:** When the user grabs a left or right edge handle and drags horizontally, the block's duration changes in real time. During this drag, the subtitle text inside the block undergoes a kinetic stretch effect: each character's horizontal scale increases proportionally to how much the block is being stretched beyond its natural text width. Characters elongate like taffy — maximum horizontal scale is 1.6x. If the block shrinks below natural text width, characters compress to minimum 0.7x horizontal scale. This stretch uses CSS transform scaleX on individual span-wrapped characters. On mouse release, all characters animate back to scaleX(1) using a spring simulation (stiffness 180, damping 12, mass 1) producing a subtle overshoot bounce.

**Snapping to waveform peaks:** While dragging, if the block edge comes within 12px of a waveform peak marker, it snaps magnetically to that position. During the approach (before snap), render a thin dashed line from the block edge to the nearest peak in #FF6B35 at 50% opacity — this is the "rubber-band tension" visual. On snap, the dashed line disappears instantly and the edge locks to the peak position.

**Playhead scrubbing:** Dragging the playhead updates which subtitle block is considered "active" (the one whose time range contains the playhead). The active block receives an ambient glow treatment.

## States

- **Default:** All blocks shown with standard styling. Playhead at position 0. Waveform fully visible.
- **Selection:** Clicking a block highlights it with a 2px solid #FF6B35 border replacing the default border. Other blocks dim to 40% opacity. The selected block's text becomes fully opaque #F0EDE6.
- **Empty:** When no subtitle entries exist, display centered text reading "No subtitles loaded" in Space Mono 14px, color #F0EDE6 at 40% opacity, with a smaller line below reading "Drop an SRT file to begin" in Space Mono 12px at 30% opacity.
- **Error:** If a loaded file fails to parse, show a toast notification at bottom-center: background #2A1520, border 1px solid #FF3535, text "Parse error — check file format" in Space Mono 13px, color #FF3535. Auto-dismiss after 4 seconds.

## Typography

All display text uses **Space Grotesk** (Bold for headings/wordmark, Medium for subtitle text in blocks). All data/monospace text uses **Space Mono** (time markers, timestamps, status messages). Load both from Google Fonts. Never use Inter, Roboto, Arial, system-ui, or Helvetica anywhere in the build.

## Color Roles

- Background / surface: #12131A (canvas), #1E1F2A (block fill)
- Ink / text: #F0EDE6 (primary), reduced opacity variants for secondary
- Accent / interactive: #FF6B35 (handles, playhead, peaks, selection border, glow)
- Error: #FF3535 (error states only)

## Motion Specifications

1. **Entrance animation:** On page load, subtitle blocks enter sequentially from the left edge. Each block starts at width 0 with overflow hidden, then animates to its calculated duration width over 300ms with cubic-bezier(0.22, 1, 0.36, 1). Stagger delay between consecutive blocks is 80ms. Text fades in simultaneously from opacity 0 to 1 over the same duration.

2. **Ambient active glow:** The currently active subtitle block (containing the playhead position) emits a soft box-shadow glow: 0 0 12px rgba(255, 107, 53, 0.3). This glow pulses gently — opacity oscillates between 0.2 and 0.4 over a 1.2s cycle using ease-in-out. The pulse resets phase when the playhead moves to a new block.

3. **Stretch-and-snap interaction:** As described above — character-level scaleX during drag, spring-back on release. The spring must feel physical: slight overshoot past 1.0 before settling. Implement via requestAnimationFrame loop applying damped harmonic motion per character.

## Hard Constraints

- Single HTML file. All CSS inline in a style tag. All JS inline in a script tag. External dependencies limited to Google Fonts CDN only.
- No canvas element required — waveform can be rendered as SVG paths or absolutely positioned div elements.
- No framework required; vanilla JS is preferred. If using a framework, it must compile to a single file.
- No emoji anywhere in the interface.
- No pill-shaped badges, no multi-layer drop shadows, no purple gradients, no glassmorphism.
- Minimum viewport: 960px wide. Below that, show a message: "Timing Conductor requires a wider viewport" in Space Mono 14px centered.
- The tool must function with demo data: include 6 hardcoded subtitle entries with realistic timing (ranging from 1.2s to 4.8s duration) and a procedurally generated waveform (random peaks with some regularity to simulate speech patterns).
- All interactive elements must have cursor: pointer or cursor: col-resize (for edge handles) as appropriate.
- Keyboard accessibility: Tab navigates between blocks, arrow keys shift block position by 1 frame (assuming 24fps), Enter selects a block.
