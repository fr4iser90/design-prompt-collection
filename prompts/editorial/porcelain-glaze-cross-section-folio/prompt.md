# Glaze Section — Editorial Folio Brief

## Brand & Concept

Build a single-page editorial folio for **Kaolin Review**, a ceramics criticism publication. The page metaphor is a horizontal cross-section cut through layered porcelain glaze: as the reader scrolls downward, they move through geological-style strata representing the material stack of a ceramic vessel — from raw slip-cast body at the top, through engobe and underglaze, down to the final fired surface gloss at the bottom. Each stratum contains one article section of ceramic criticism.

The visual language draws from **humane industrial** sensibility: think aluminum bezels, porcelain instrument panels, gasket seals, and kiln-control readouts. Calm, precise, machined. No steampunk ornamentation, no pottery-craft warmth.

## Palette

- **#F2EDE6** (kaolin white): Primary background for upper strata; cool, chalky, slightly warm but NOT cream-yellow. This is the color of dried porcelain slip before firing.
- **#1C1917** (graphite black): All body text, headings, rules. Near-black with zero blue cast.
- **#B8A08A** (raw-slip tan): Accent for stratum boundary lines, pull-quote marks, active state indicators. A desaturated earth tone used sparingly — never as a fill for large areas.
- **#8C9A97** (kiln-shadow grey-green): Secondary accent for footnote text reveals, hover states on section boundaries, craze-line strokes.
- **#D4C5B5** (bisque mid-tone): Used only for the deepest stratum background gradient endpoint; creates subtle depth without warmth dominance.

Never use these colors in equal proportion. Kaolin white dominates 70%+ of viewport. Graphite is text-only. Tan and grey-green are accents under 5% coverage combined.

## Typography

- **Display / Headlines**: Freight Text Pro (or fallback: Cormorant Garamond). Set headlines at 48–72px, weight 400–500, tight tracking (-0.02em). Headlines sit flush-left within their stratum, never centered.
- **Body / Long-form**: Reckless Neue (or fallback: Lora). Set at 18px/1.7 line-height, max measure 62ch. Body text has generous leading to evoke the spaciousness between glaze layers.
- **Captions / Footnotes**: Freight Text Pro at 13px, uppercase, letter-spacing 0.08em, color #8C9A97.
- **Pull-quotes**: Reckless Neue italic, 28px, indented 4rem from left margin, preceded by a single em-dash rule in #B8A08A.
- **Section numbers**: Large display numerals (120px) set in Freight Text Pro Light, positioned as watermarks behind content at 8% opacity in #1C1917.

Ban: Inter, Roboto, Arial, system-ui, Helvetica. Ban: all-caps body text. Ban: gradient text fills.

## Layout Structure

The page uses a **sticky chapter rail** on the left side (80px wide) that shows the current stratum as a vertical progress indicator — thin horizontal lines stacked vertically, with the active stratum's line thickening to 3px in #B8A08A. The rail labels each stratum with a short title rotated 90° in caption typography.

Each stratum is a full-width horizontal band, minimum 100vh height, separated by a **section boundary** — a 2px horizontal rule in #B8A08A with 48px of whitespace above and below. Within each stratum:

- Left column (40% width): Article heading, author byline, lead paragraph, and a high-resolution macro photograph of ceramic surface detail (use placeholder with appropriate aspect ratio and alt text).
- Right column (55% width, offset by 5% gutter): Body text flowing in single-column measure, with inline footnotes revealed on hover/tap.
- Stratum backgrounds have extremely subtle texture: a CSS noise filter or tiny repeating SVG grain at 2–3% opacity to suggest porcelain surface without being literal.

At the very top of the page, before the first stratum: a minimal masthead. "KAOLIN REVIEW" set in Freight Text Pro, 14px, uppercase, letter-spacing 0.2em, centered horizontally with 32px padding-top. Below it, a single 1px rule in #1C1917 spanning 200px centered. No navigation links, no hamburger menu, no logo mark beyond the wordmark.

At the bottom, after the final stratum: a colophon block with issue number, date, and typeset credits in caption typography, separated from the last stratum by the same boundary rule treatment.

## Motion Specification

### Entrance Motion
As each stratum enters the viewport (IntersectionObserver threshold 0.15), its text blocks animate upward from 24px below their final position using `transform: translateY(24px)` transitioning to `translateY(0)`. Timing function: cubic-bezier(0.22, 1.4, 0.36, 1) — this creates a slight overshoot and settle, evoking text surfacing through viscous glaze. Duration: 600ms. Stagger child elements by 80ms intervals. The large section-number watermark fades in simultaneously from opacity 0 to 0.08 over 800ms.

### Ambient Craze Lines
Every 6–12 seconds (randomized), a craze-pattern line propagates across the currently visible stratum background. Implement as an SVG path with stroke-dasharray animation: the path draws itself over 1.2 seconds, holds for 1 second, then fades out over 1.8 seconds. Stroke: 0.5px, color #8C9A97 at 40% opacity. Paths should be angular, branching, and irregular — resembling the crackle network in crazed glaze. Generate paths procedurally using a simple random-walk algorithm with 45° angle bias. Maximum 3 concurrent craze lines per stratum.

### Boundary Compression Interaction
When the user hovers (or taps on touch) a section boundary rule, the 48px whitespace above and below compresses to 28px (roughly 40% reduction) over 300ms ease-out. Simultaneously, hidden footnote text (styled in caption typography, color #8C9A97) fades in from opacity 0 to 1 within the compressed zone. On mouse-out, everything reverses over 400ms ease-in. This creates a tactile sense of pressing into the material seam between layers.

### Scroll Rhythm
Use scroll-snap-type: y proximity on the container so that strata gently snap into alignment when scrolling slowly, but free-scroll is preserved for fast flicks. The sticky chapter rail updates its active indicator based on which stratum occupies >50% of viewport height.

## Hard Constraints

- Single HTML file with embedded CSS and vanilla JS. No frameworks, no build tools.
- Total page weight target: under 80KB excluding images.
- Images: Use placeholder rectangles with correct aspect ratios and descriptive alt text. Do not load external images.
- Fonts: Load from Google Fonts CDN or specify as @font-face with named files. If unavailable, fall back to Cormorant Garamond and Lora respectively.
- Accessibility: All interactive elements must be keyboard-focusable. Boundary compression triggers on :focus-visible as well as :hover. Respect prefers-reduced-motion: disable entrance animations and craze lines; retain only opacity transitions.
- Responsive: At viewport widths below 768px, collapse to single-column layout, hide the sticky rail, and stack stratum content vertically. Boundary interaction becomes tap-to-expand.
- No JavaScript libraries. No canvas. No WebGL. Pure DOM, CSS, SVG, and IntersectionObserver.
- Color contrast: All text must meet WCAG AA (4.5:1 minimum for body text). Verify #1C1917 on #F2EDE6 passes.
- No purple gradients, no glass-morphism, no neumorphic shadows, no emoji, no pill-shaped buttons, no newsletter modals, no cookie banners.
- The page must feel like reading a printed journal spread digitally — calm, deliberate, unhurried. Whitespace is structural, not decorative.

## What This Is NOT

This is not a SaaS landing page. Not a portfolio grid. Not a newspaper pastiche with dense multi-columns. Not a pottery studio's warm artisanal website. Not a craft-market aesthetic. The restraint is clinical and industrial — closer to a Braun product manual than a kitchen-counter mug shop.
