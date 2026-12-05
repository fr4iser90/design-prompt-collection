## Concept

Fiber Register is an editorial experience for Kozo Press, a fictional literary magazine rooted in the material culture of Japanese washi paper. The core metaphor: reading is not flat — it is the experience of looking through stacked sheets of translucent kozo fiber paper, each sheet carrying a different voice or chapter. The interface makes this literal. Multiple article layers stack vertically with controlled transparency, allowing text beneath to ghost through. Navigation between chapters uses a physical sheet-peel gesture rather than conventional links or buttons.

The design rejects all clichés of "Japanese-inspired" web design (no cherry blossoms, no red circles, no bamboo textures). Instead, it derives every visual decision from the physics of wet-laid paper: fiber visibility, light transmission through thin sheets, the way pages curl when lifted, and the irregular beauty of handmade surfaces. The result should feel like a high-end literary publication that happens to exploit browser capabilities rather than fighting them.

The emotional register is quiet, tactile, and contemplative — matching the reading experience of a well-made journal. Nothing shouts. Depth emerges gradually through accumulated translucency and subtle motion.

## Palette

Three colors, strictly enforced:

| Role | Hex | Usage |
|------|-----|-------|
| Background / Paper | #F5F0E6 | Page background, sheet fills (at varying alpha) |
| Ink | #1A1714 | All text, fiber strokes, chapter numbers |
| Accent | #8B4D6E | Active chapter indicator, pull-quote borders, peel-edge shadow tint |

No other colors permitted. No gradients except the single-purpose peel curl shadow. No opacity tricks that introduce new perceived hues. The constraint forces elegance through limitation.

Sheet alpha values create depth hierarchy:
- Layer 0 (deepest/last): rgba(245, 240, 230, 0.70)
- Layer 1: rgba(245, 240, 230, 0.78)
- Layer 2: rgba(245, 240, 230, 0.85)
- Layer 3 (topmost/first): rgba(245, 240, 230, 0.92)

These values ensure text on deeper layers remains perceptible but clearly subordinate, mimicking how stacked paper reduces light transmission.

## Type

**EB Garamond** (Google Fonts, weights 400 and 600):
- Chapter headlines: weight 600, size clamp(2.2rem, 4vw, 3.6rem), line-height 1.05, letter-spacing -0.02em
- Pull-quotes: weight 400 italic, size clamp(1.4rem, 2.5vw, 1.8rem), line-height 1.4
- Drop caps (optional enhancement): weight 600, 3.2em, float left

**DM Sans** (Google Fonts, weights 400 and 500):
- Body text: weight 400, size 1.05rem, line-height 1.72, max-width 62ch
- Chapter labels/numbers: weight 500, size 0.75rem, uppercase, letter-spacing 0.12em
- Navigation rail labels (if shown on hover): weight 500, size 0.7rem

All text rendered as live DOM text nodes. Selectable, accessible, screen-reader compatible. No text-as-image anywhere.

Pull-quote styling: left border 2px solid #8B4D6E, padding-left 1.5rem, margin 2.5rem 0. Attribution in DM Sans 400 at 0.85rem below the quote.

## Layout

Four article sheets stacked in a vertical scroll container. Each sheet occupies min-height: 100vh with internal padding of clamp(3rem, 8vw, 6rem) horizontal and clamp(4rem, 10vh, 8rem) vertical.

Stacking mechanism: each sheet is a `<section>` element with position relative within a shared container that uses negative margin-top (approximately -15vh) to create overlap. Z-index increases for deeper sheets so earlier content sits visually on top.

Alternatively (preferred implementation): use a fixed-position viewport container with absolutely positioned sheets that translate based on scroll progress. This gives precise control over the parallax and peel mechanics.

Chapter rail: fixed position, right edge, vertically centered. Four horizontal lines (initial state: width 24px, height 2px, background #1A1714 at opacity 0.3, gap 12px). Active line: width 36px, background #8B4D6E, opacity 1. Transition between states: 300ms ease.

Content per sheet:
- Chapter number (e.g., "I", "II", "III", "IV") top-left
- Headline (one line, maximum 8 words)
- Two body paragraphs (minimum 80 words each, thematically coherent)
- One pull-quote (maximum 20 words, attributed)

Responsive behavior:
- Desktop (>1024px): full layout as described
- Tablet (768px–1024px): reduce horizontal padding, parallax amplitude halved
- Mobile (<768px): sheets become full-opacity sequential scroll (no overlap), parallax disabled unless DeviceOrientationEvent available, fiber count reduced to 8, chapter rail becomes bottom-fixed horizontal dots

## Motion

**Entrance (page load):**
All sheets begin with a randomized Y-offset (2px–6px per sheet, seeded deterministically). Over 800ms with cubic-bezier(0.25, 0.46, 0.45, 0.94), they settle to final position. This fires once. If prefers-reduced-motion is active, skip entirely.

**Parallax (continuous):**
Track mouse position relative to viewport center. Normalize to -1...1 range. Each sheet translates X by (depth_index * 2px * normalized_x) and Y by (depth_index * 1px * normalized_y). Maximum total displacement: 8px. Throttle to 30fps via requestAnimationFrame with timestamp check. On touch devices, use DeviceOrientationEvent gamma/beta if permission granted; otherwise disable.

**Ambient fibers (continuous):**
12–18 SVG `<path>` elements in a fixed overlay container (pointer-events: none, z-index above sheets but below chapter rail). Each path is a quadratic bezier curve, length 120px–400px, stroke #1A1714, stroke-width 0.5–1.2px, fill none, opacity 0.08–0.35.

Animation: CSS @keyframes translating each fiber horizontally across viewport width over 20–45 seconds (randomized per fiber via inline style). Add a secondary keyframe for vertical oscillation (±3px, half the horizontal duration). Both loop infinitely. Stagger animation-delay randomly.

On prefers-reduced-motion: set animation-play-state to paused.

**Sheet peel (scroll-triggered):**
IntersectionObserver watches each sheet's midpoint (threshold 0.5). When a sheet's midpoint exits the viewport upward (scrolled past), trigger peel on the sheet above it.

Peel sequence (600ms total):
1. Add class `.peeling` — sets transform-origin to top-right, will-change to transform/opacity
2. Apply transform: rotateY(-12deg) translateY(-30px), opacity: 0
3. ::after pseudo-element shows curl shadow: linear-gradient(90deg, rgba(26,23,20,0.15), transparent), width animates 0→100% over first 300ms, then opacity fades to 0 over remaining 300ms
4. On transitionend: set visibility hidden, remove will-change

Reverse (scroll back up): remove `.peeling`, play reverse over 500ms with same easing.

Disable scroll-snap during active peel (toggle class on container).

## Constraints

- Single HTML file. Inline all CSS in `<style>` and all JS in `<script>`.
- External resources limited to: Google Fonts CDN for EB Garamond and DM Sans only.
- Zero JavaScript frameworks or libraries.
- No canvas, no WebGL, no SVG filters that approximate blur/glow.
- No border-radius on any sheet element.
- No box-shadow except the peel ::after curl effect.
- No backdrop-filter, no glassmorphism.
- No images of any kind (no img, no background-image, no SVG illustrations).
- No emoji characters anywhere in the document.
- prefers-reduced-motion respected globally: disable parallax, pause fibers, replace peel with 200ms opacity fade.
- Minimum viewport support: 375px width.
- Maximum viewport support: 2560px width.
- File size budget: under 40KB excluding font downloads.
- Semantic HTML required: article, section, nav, blockquote, header, main.
- All interactive elements keyboard-accessible (chapter rail clickable lines are buttons with aria-labels).
- Color contrast: body text must maintain WCAG AAA (7:1+) against its immediate background layer.
- No auto-playing audio, no video, no third-party embeds.

## Acceptance criteria

- [ ] Page renders four distinct article sections with visible translucency stacking (deeper sheets show through upper sheets at reduced opacity)
- [ ] Mouse parallax produces measurable horizontal/vertical displacement differences between layers (verifiable via DevTools computed styles)
- [ ] At least 12 fiber SVG paths are present and animating continuously with varied durations
- [ ] Scrolling past a chapter midpoint triggers a visible peel animation on the upper sheet within 100ms of intersection threshold being met
- [ ] Peel animation completes within 600ms ± 50ms and reveals the next sheet fully
- [ ] Scrolling back up reverses the peel (sheet becomes visible again)
- [ ] Chapter rail on right side correctly highlights active chapter and responds to clicks
- [ ] Only three hex colors appear in computed styles (#F5F0E6 variants, #1A1714, #8B4D6E)
- [ ] EB Garamond loaded for headlines/quotes; DM Sans loaded for body/UI (verified via document.fonts)
- [ ] prefers-reduced-motion media query disables parallax, pauses fiber animations, and simplifies peel to opacity-only
- [ ] Page functions at 375px viewport width without horizontal overflow
- [ ] No external JS libraries detected in network requests
- [ ] All text is selectable and readable (user-select: text on all content areas)
- [ ] Total HTML file size under 40KB uncompressed
- [ ] No border-radius, no box-shadow (except peel), no backdrop-filter in any computed style
- [ ] Semantic elements present: at least one <article>, four <section>s, one <nav>, one <blockquote>
