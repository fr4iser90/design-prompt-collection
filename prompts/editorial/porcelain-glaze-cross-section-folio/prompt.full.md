## Concept

**Glaze Section** is an editorial folio for *Kaolin Review*, a publication devoted to serious ceramics criticism. The page architecture embodies a horizontal cross-section through layered porcelain: as readers scroll downward, they descend through material strata — slip-cast body, engobe barrier, underglaze, fluxed surface — with each stratum housing one complete article section. The reading experience mirrors stratigraphic excavation: moving from rough, foundational material toward refined, finished surface. The emotional register is calm precision — kiln-fired restraint, not pottery-shop warmth. Think of a materials science lab report typeset with the care of a literary quarterly.

The brand signal is typographic: "KAOLIN REVIEW" appears once at the top as a quiet wordmark, and the sticky chapter rail serves as the persistent navigational imprint. No logos, no icons, no illustration beyond procedural craze-line patterns.

## Palette

| Role | Hex | Usage |
|------|-----|-------|
| Background (dominant) | #F2EDE6 | All stratum backgrounds; cool kaolin white, chalky, not cream-yellow |
| Ink (text) | #1C1917 | All type, rules, watermarks; near-black, zero blue cast |
| Accent primary | #B8A08A | Section boundary rules, pull-quote dashes, active rail indicator |
| Accent secondary | #8C9A97 | Craze lines, footnote text, hover states, caption color |
| Depth gradient | #D4C5B5 | Only the final stratum's background gradient endpoint |

Coverage discipline: #F2EDE6 occupies ≥70% of any viewport. #1C1917 is text/stroke only, never a fill. #B8A08A and #8C9A97 combined stay under 5% of visible area. #D4C5B5 appears only once, at the page's deepest point.

Forbidden: any purple, any warm orange, any saturated color, any gradient on text, any color used decoratively without semantic role.

## Type

**Display face**: Freight Text Pro (fallback: Cormorant Garamond from Google Fonts)
- Headlines: 48–72px, weight 400–500, tracking -0.02em, flush-left
- Section watermarks: 120px, weight 300, opacity 0.08
- Masthead: 14px, uppercase, tracking 0.2em

**Body face**: Reckless Neue (fallback: Lora from Google Fonts)
- Body text: 18px, line-height 1.7, max-width 62ch
- Pull-quotes: 28px italic, indent 4rem, preceded by em-dash in #B8A08A

**Caption face**: Freight Text Pro
- Captions/footnotes: 13px, uppercase, tracking 0.08em, color #8C9A97

Hard ban: Inter, Roboto, Arial, system-ui, Helvetica, sans-serif defaults. No all-caps body copy. No font weights below 300. No more than two typefaces active on the page.

## Layout

**Masthead** (top of page):
- Centered wordmark "KAOLIN REVIEW" in caption style
- Single 1px rule beneath, 200px wide, centered
- 32px top padding, 64px bottom padding before first stratum
- No navigation, no menu, no CTA

**Sticky Chapter Rail** (left edge, desktop only):
- Fixed position, 80px wide, full viewport height
- Contains 5–7 thin horizontal lines (one per stratum)
- Active stratum: line thickens to 3px, color #B8A08A
- Inactive lines: 1px, color #1C1917 at 20% opacity
- Labels rotated 90° in caption typography beside each line
- Hidden below 768px viewport width

**Strata** (main content):
- Each stratum: full-width band, min-height 100vh
- Separated by section boundary: 2px rule in #B8A08A with 48px whitespace above/below
- Internal layout: two columns (40% / 55%) with 5% gutter
- Left column: heading, byline, lead paragraph, image placeholder (3:2 ratio)
- Right column: body text, inline footnotes
- Background: #F2EDE6 with optional 2% SVG noise texture overlay
- Final stratum: background transitions subtly toward #D4C5B5 at bottom edge

**Colophon** (bottom):
- Issue number, date, typeset credits in caption style
- Separated from last stratum by standard boundary treatment
- 96px bottom padding

**Responsive** (below 768px):
- Single column, full-width content with 24px side padding
- Sticky rail hidden
- Strata stack vertically with same boundary treatment
- Image placeholders span full content width

## Motion

**Entrance (scroll-triggered)**:
- Trigger: IntersectionObserver, threshold 0.15
- Animation: translateY(24px) → translateY(0), opacity 0 → 1
- Timing: cubic-bezier(0.22, 1.4, 0.36, 1) — overshoot settle
- Duration: 600ms per element, 80ms stagger between children
- Watermark: opacity 0 → 0.08 over 800ms simultaneously

**Ambient Craze Lines**:
- Frequency: every 6–12 seconds, randomized per stratum
- Implementation: SVG path with stroke-dasharray/dashoffset animation
- Draw duration: 1.2s, hold: 1s, fade: 1.8s
- Stroke: 0.5px, #8C9A97 at 40% opacity
- Path generation: random walk with 45° angle bias, branching at nodes
- Max 3 concurrent lines per visible stratum
- Disabled entirely when prefers-reduced-motion is active

**Boundary Compression**:
- Trigger: :hover or :focus-visible on boundary element
- Whitespace compresses from 48px to 28px (40% reduction)
- Hidden footnote text fades in: opacity 0 → 1
- Compress duration: 300ms ease-out
- Decompress duration: 400ms ease-in
- Touch: tap toggles state, tap elsewhere dismisses

**Scroll Snap**:
- Container: scroll-snap-type: y proximity
- Each stratum: scroll-snap-align: start
- Proximity mode allows free-scroll on fast input while gently aligning on slow scroll

**Reduced Motion**:
- Disable: entrance translateY, craze lines, scroll-snap
- Retain: opacity transitions only, boundary compression (reduced to instant toggle)

## Constraints

- Single HTML file, embedded CSS and vanilla JavaScript
- No external dependencies except Google Fonts CDN
- No frameworks, no libraries, no build step
- Page weight under 80KB (excluding font files)
- Images: placeholder divs with correct aspect-ratio CSS and alt attributes
- Keyboard accessible: all interactive zones focusable, boundary compression on :focus-visible
- prefers-reduced-motion respected throughout
- WCAG AA contrast compliance for all text/background combinations
- No canvas, no WebGL, no requestAnimationFrame loops (except craze line timing via setTimeout/setInterval)
- No purple gradients, glass-morphism, neumorphism, emoji, pill buttons, modals, cookie banners
- No warm terracotta, no hand-drawn illustrations, no stock-photo aesthetics
- Semantic HTML: <article>, <section>, <aside> for rail, proper heading hierarchy
- Print stylesheet: strip all motion, show all footnotes inline, remove rail

## Acceptance criteria

- [ ] Page renders as a single HTML file with no external dependencies beyond font CDN
- [ ] Five strata visible on scroll, each containing distinct article content with heading, body text, and image placeholder
- [ ] Sticky chapter rail visible on desktop (≥768px), hidden on mobile, updates active state correctly during scroll
- [ ] Section boundaries show 2px #B8A08A rules with 48px spacing above and below
- [ ] Hovering/focusing a boundary compresses whitespace and reveals footnote text; releasing reverses
- [ ] Entrance animations fire on scroll with overshoot easing; staggered by 80ms
- [ ] Craze lines appear periodically as SVG paths drawing themselves across stratum backgrounds
- [ ] prefers-reduced-motion media query disables entrance transforms and craze lines
- [ ] All text meets WCAG AA contrast ratio against its background
- [ ] Typography uses exactly two named faces (Freight Text Pro/Cormorant Garamond + Reckless Neue/Lora); no Inter, Roboto, Arial, or system fonts
- [ ] Color palette matches specified hex values; no purple, no warm orange, no saturated hues
- [ ] Masthead shows only wordmark and rule — no navigation elements
- [ ] Colophon present at page bottom with issue metadata
- [ ] Layout collapses to single column below 768px with no horizontal overflow
- [ ] Page feels calm and deliberate — no jarring animations, no auto-playing video, no pop-ups
- [ ] Total DOM size reasonable: under 200 elements for content structure (excluding generated craze SVG paths)
