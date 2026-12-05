Build a single-page Svelte tool called **Kernwell — Letterpress Compositor**. This is a working imposition surface for print production: the user types or pastes text, adjusts a press-pressure slider, and watches glyphs physically deform in real time as letterform compression becomes functional data about ink-transfer depth.

## Layout & Chrome

The viewport is divided into three zones using CSS Grid. Top bar (48px tall) holds the product wordmark "Kernwell" set in Canela weight 400, left-aligned, at 14px tracking +0.08em. No navigation links, no hero, no marketing copy. The wordmark sits on a 1px solid bottom border (#6B5E50 at 40% opacity) that reads as a hairline rule.

Main area splits into two columns. Left column (flex: 1) is the **composing stick**: a full-height panel with background #1A1714 where typed text lives. Right column (fixed 280px) is the **pressure panel** containing the slider control, ink-depth readout, and a small imposition preview grid (2×3 thumbnail cells showing how the current page breaks across sheets). Panels are separated by a 1px vertical hairline in #6B5E50.

Bottom bar (36px) displays character count, line count, and estimated sheet usage in IBM Plex Mono 11px, color #6B5E50. No rounded corners anywhere in chrome.

## Composing Stick Behavior

The composing stick accepts keyboard input directly—no visible textarea. A blinking caret (2px wide, #C4522A, blink rate 530ms) indicates cursor position. Text renders in Canela, default size 28px, line-height 1.35, color #E8DFD1. Each character is wrapped in a `<span>` so it can be individually transformed.

When the pressure slider is at zero, glyphs render at their natural metrics. As the user drags the slider upward (range 0–100), every glyph undergoes progressive deformation:
- `scaleY` decreases from 1.0 to 0.96 (at max pressure)
- Descenders (g, p, q, y, j) flatten via `translateY` shift upward by 1–2px
- Counters (the enclosed spaces in o, e, a, b, d) visually narrow through `scaleX` reduction of 2–4%
- Stroke weight appears to increase via a subtle `text-shadow: 0 0 0.5px #E8DFD1` accumulation

Deformation applies continuously during drag—not stepped. Use `requestAnimationFrame` interpolation so the transition feels like physical resistance building.

## Pressure Panel

The slider is custom-rendered: a vertical track (height 200px, width 4px, background #6B5E50) with a thumb that is a 16×16 square rotated 45° (diamond shape), filled #C4522A. Below the slider, a numeric readout shows the current pressure value (0–100) in IBM Plex Mono 13px, color #E8DFD1. Label above slider reads "PRESSURE" in IBM Plex Mono 10px uppercase, letter-spacing 0.12em, color #6B5E50.

Below the pressure readout, an **ink-depth indicator**: a horizontal bar (full panel width minus 32px padding, height 8px) whose fill transitions from rgba(196,82,42,0.25) at zero pressure to rgba(196,82,42,0.8) at maximum. The bar has no border-radius. Label reads "INK DEPTH" in same micro-caps style.

At the bottom of the panel, the imposition preview shows a 2×3 grid of 48×64px rectangles (cells represent page segments). Cells are outlined with 1px dashed #6B5E50. Filled portions show a simplified block representation of text density. This updates as text changes.

## Entrance Animation

On first load, if there is existing text (hardcoded sample: "PRESS THE PAPER INTO THE METAL"), each word arrives sequentially. Words slide in from the right edge of the composing stick as complete units. Each word translates from `translateX(100%)` to `translateX(0)` over 300ms with cubic-bezier(0.25, 0.46, 0.45, 0.94). Upon arrival, a spring snap (damping ratio 0.6, stiffness 180) locks the word flush against the previous word with 4px overshoot settling within 120ms. Words stagger by 80ms intervals.

## Interaction: Word Stamp

Clicking any word in the composing stick triggers the stamp-press interaction:
1. The word's container scales `scaleY(0.94)` over 80ms (ease-in)
2. Holds at 94% for 40ms
3. Releases with elastic easing (overshoot to 102%, settle to 100% over 200ms)
4. Simultaneously, the word's text-fill color shifts from its current ink state toward a deeper saturation: the ink-depth gradient intensifies from the current opacity level toward #C4522Acc

This stamp action marks the word as "transferred"—a small dot (3px circle, #C4522A) appears below the word baseline, indicating this unit has been pressed/committed.

## States

- **Default**: Empty composing stick shows placeholder text "Begin composing…" in Canela italic, 28px, color #6B5E50 at 50% opacity. Caret blinks at start position. Pressure slider at 0. Ink depth bar empty.
- **Selection**: Individual words can be selected (click-drag or click). Selected words get a 1px solid #C4522A outline with 2px offset. Pressure deformation still applies to selection.
- **Empty**: When all text is deleted, the composing stick returns to placeholder state. Imposition preview clears to empty cells.
- **Error**: If text exceeds 2000 characters, a warning strip appears at the bottom of the composing stick: 1px top border #C4522A, background rgba(196,82,42,0.08), message "Sheet capacity exceeded — trim 1 line minimum" in IBM Plex Mono 11px #C4522A. Deformation continues but new characters render at 60% opacity.

## Typography Constraints

Display/headlines: **Canela** (weights 300, 400, 500). Load from Cloudflare Fonts or equivalent CDN. Never use system serif fallbacks for the composing stick text.
Body/data/chrome: **IBM Plex Mono** (weights 400, 500). Used for all labels, readouts, status text, and the imposition cell annotations.

No other typefaces permitted. No emoji. No icon fonts.

## Color Roles

- #1A1714 — Primary background (composing stick, main canvas)
- #E8DFD1 — Ink/text color on dark backgrounds (primary content)
- #C4522A — Accent: pressure indicators, interactive highlights, stamp marks, caret
- #6B5E50 — Muted: borders, labels, secondary text, disabled states

Never use pure black (#000000) or pure white (#FFFFFF).

## Hard Constraints

- Single HTML file or single Svelte component deliverable
- All animations must respect `prefers-reduced-motion`: disable entrance slides, replace stamp elastic with instant state change, remove ambient deformation transitions (snap immediately)
- No card components—the composing stick is a panel, not a card
- No dashboard widget layout—one task per view
- No marketing hero section
- No purple gradients, no glow effects, no box-shadows beyond 0 0 0 (zero spread)
- No pill-shaped buttons or tag chips
- Glyph deformation must be driven by CSS custom properties updated via JS, not inline style thrashing
- Slider must be keyboard-accessible (arrow keys adjust by 5 units)
- Font loading must use `font-display: swap` with a monospace fallback to prevent layout shift
