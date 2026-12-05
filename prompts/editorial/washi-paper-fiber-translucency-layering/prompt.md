Deliverable: single-file HTML/CSS/JS.

# Fiber Register — Kozo Press Literary Magazine

## Brand & Concept

Kozo Press is a literary magazine whose entire visual logic derives from the physical properties of washi paper — specifically kozo fiber sheets stacked in layers. The interface treats each article or chapter as a translucent sheet laid atop the previous one. Readers experience genuine spatial depth through material physics alone: no 3D libraries, no WebGL, no canvas rendering. Pure CSS transforms and opacity stacking simulate the way light passes through thin handmade paper.

The page must feel like you are holding a stack of wet-laid kozo sheets against a lightbox. Text on lower layers bleeds through upper layers at reduced opacity. Fiber strands — the long bast fibers visible in quality washi — drift as living elements across the surface. Chapter navigation uses a literal sheet-peel metaphor rather than conventional pagination.

## Palette

Three colors only:
- **#F5F0E6** — warm off-white representing raw kozo pulp background. This is the base layer color and the overall page background.
- **#1A1714** — deep ink black-brown for primary text, headings, and fiber strand strokes. Never pure #000.
- **#8B4D6E** — muted plum accent used sparingly for active chapter indicators, link underlines, pull-quote marks, and the curl-shadow edge during peel transitions.

No gradients. No additional hues. The restraint IS the design.

## Typography

- **Display / Headlines:** EB Garamond (Google Fonts). Use weights 400 and 600. Set headlines at 2.4rem–3.6rem with tight leading (1.05). Letter-spacing: -0.02em for large sizes.
- **Body / UI:** DM Sans (Google Fonts). Weight 400 for body at 1.05rem, line-height 1.72. Weight 500 for chapter labels and navigation elements.
- Pull-quotes use EB Garamond italic at 1.8rem, indented with a left border of #8B4D6E at 2px width.
- All text must be selectable. No text rendered inside images or as SVG paths.

## Layout Structure

The page is a vertical scroll composition containing exactly four "sheets" (article sections), each representing a chapter or editorial spread.

Each sheet is a full-viewport-height section (min-height: 100vh) positioned with absolute or fixed stacking context. Sheets overlap by approximately 15vh so that content from adjacent chapters peeks through the translucent upper sheet.

Sheet backgrounds use rgba versions of #F5F0E6 at varying alpha values:
- Sheet 1 (topmost initially): rgba(245, 240, 230, 0.92)
- Sheet 2: rgba(245, 240, 230, 0.85)
- Sheet 3: rgba(245, 240, 230, 0.78)
- Sheet 4: rgba(245, 240, 230, 0.70)

This creates the illusion that deeper sheets are more obscured by accumulated fiber layers above them.

Each sheet contains:
- A chapter number in DM Sans 500, small caps, positioned top-left with generous margin (clamp(2rem, 5vw, 4rem))
- A headline in EB Garamond 600
- Two paragraphs of body copy (use placeholder literary text about paper craft, writing, or nature — minimum 80 words per paragraph)
- One pull-quote styled as described above

A sticky chapter rail sits on the right edge (position: fixed, right: 2rem, top: 50%, transform: translateY(-50%)). It displays four small horizontal lines (24px wide, 2px tall, spaced 12px apart). The active chapter's line extends to 36px and changes color to #8B4D6E. Clicking a line scrolls to that sheet.

## Entrance Motion

On initial load, all four sheets are visible simultaneously in their stacked positions. Over 800ms, they settle into final position using a subtle ease-out transform: each sheet translates Y by a random offset between 2px–6px (simulating imperfect hand-placement of paper sheets). This settling animation fires once on DOMContentLoaded.

Mouse/touch parallax: as the user moves their cursor horizontally, each sheet translates X proportionally to its depth index (sheet 1: ±2px, sheet 2: ±4px, sheet 3: ±6px, sheet 4: ±8px). Vertical mouse movement adds ±1px per depth level. Use requestAnimationFrame throttled to 30fps. Maximum displacement never exceeds 8px in any direction.

## Ambient Fiber Strands

Generate 12–18 SVG path elements representing individual kozo fibers. Each fiber is a slightly curved line (quadratic bezier, 120px–400px length) with stroke-width between 0.5px and 1.2px, stroke color #1A1714, and fill none. Opacity ranges from 0.08 to 0.35 randomly assigned.

Fibers are distributed across the full document height and animate continuously via CSS keyframe animations: each fiber drifts horizontally over 20–45 seconds (randomized duration per fiber) with a slight vertical oscillation (±3px over the same period). Fibers loop infinitely. They should occasionally cross over text areas, creating momentary visual texture without fully obscuring readability (max opacity 0.35 ensures this).

Fibers must not interfere with pointer events (pointer-events: none on the fiber container).

## Sheet-Peel Interaction

When the user scrolls past a chapter boundary (detected via IntersectionObserver on each sheet's midpoint), the current topmost sheet initiates a peel-away transition:

1. The sheet receives a class `.peeling`
2. Transform-origin shifts to top-right corner
3. Over 600ms, the sheet rotates around its Y-axis by -12deg and translates upward by 30px while reducing opacity to 0
4. A pseudo-element (::after) simulates the curl shadow: a dark gradient strip (linear-gradient from rgba(26,23,20,0.15) to transparent) appears along the lifting edge, scaling from 0% to 100% width during the first 300ms then fading out in the remaining 300ms
5. After completion, the peeled sheet gets `visibility: hidden` and the next sheet becomes interactive

Peels are reversible: scrolling back up un-peels sheets in reverse order (same animation played in reverse over 500ms).

Use `will-change: transform, opacity` on sheets during animation only (add/remove class).

## Scroll Behavior

Scroll-snap is enabled on the container with `scroll-snap-type: y mandatory` and each sheet has `scroll-snap-align: start`. However, snap behavior must feel soft — use `scroll-behavior: smooth` and ensure the snap doesn't fight the peel animation (disable snap temporarily during peel via JS class toggle).

## Hard Constraints

- No external dependencies beyond Google Fonts (EB Garamond, DM Sans). No Three.js, no GSAP, no anime.js.
- No images, no photographs, no icon fonts, no emoji.
- No border-radius on sheets (washi sheets have torn/straight edges, not rounded corners).
- No box-shadow except the peel curl shadow described above.
- No purple glow, no glassmorphism blur, no neumorphic effects.
- All animations must respect `prefers-reduced-motion`: disable parallax, freeze fibers in place, replace peel with instant opacity transition (200ms).
- Page must be fully functional at viewport widths from 375px to 2560px. On mobile (<768px), reduce parallax to device orientation if available, otherwise disable. Reduce fiber count to 8.
- Total file size target: under 40KB uncompressed (excluding font files).
- Semantic HTML: use `<article>`, `<section>`, `<nav>`, `<blockquote>` appropriately.
- Color contrast ratio for body text (#1A1714 on #F5F0E6) exceeds WCAG AAA (it does at ~16:1 — maintain this by never reducing sheet opacity below 0.70 for the active reading layer).

## Content

Write original placeholder content (not lorem ipsum) themed around Japanese paper-making, calligraphy, and literary craft. Four chapters with distinct titles such as "The First Pounding," "Fiber and Water," "Sheet Against Light," and "What Remains Between Pages." Each chapter: headline + two paragraphs (80+ words each) + one pull-quote (under 20 words).
