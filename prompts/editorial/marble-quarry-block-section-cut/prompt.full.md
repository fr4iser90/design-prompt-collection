## Concept

Seam & Vein is the digital reading experience for **Lithos Review**, a print-born architecture criticism quarterly. The site's structural logic derives entirely from the geology of marble extraction: articles are "block sections," editorial hierarchy maps to stratigraphic depth, and navigation metaphors come from quarry operations rather than web conventions. The reader experiences the publication as if peeling back layers of a physical stone block to access meaning at varying depths. This is material-poetry applied to editorial design — the medium (digital page) borrows its spatial logic from the subject matter (extracted stone).

The page is a long-scroll folio. There is no homepage grid, no sidebar, no newsletter modal. You arrive at an article and descend through it as though descending into a quarry face. The provenance rail at the bottom anchors you to real-world context (which quarry, which depth, which era of extraction) while you read.

## Palette

Five colors, all drawn from actual Carrara and Calacatta marble sampling:

- **#F2EDE8** — Surface/background. The color of freshly cut marble dust. Used as the page background and lightest strata band.
- **#1C1917** — Ink/text. Near-black with warm undertone, matching the darkest veins in high-iron marble. Used for all body text, headings, and the provenance rail background.
- **#7A6F5F** — Accent/muted. Mid-tone grey-brown from weathered quarry faces. Used for secondary text, deck paragraphs, muted labels, and the mineral grain noise color.
- **#B8A8A0** — Deep strata. Warm mid-grey representing compressed lower layers. Used for deeper background bands, section break gradients, and provenance marker borders.
- **#D4C5A9** — Mid strata. Pale gold-beige from iron-oxide staining in middle layers. Used for mid-band backgrounds and gradient stops.

No color is used decoratively without geological justification. The palette progresses naturally from surface to depth.

## Type

**Display: Cormorant Garamond** (Google Fonts). Weights 300 (light italic for titles and pull-quotes) and 700 (bold for masthead). The serif construction evokes classical inscription — appropriate for a publication about built form. Letter-spacing on display sizes: 0.01em for body-scale, 0.12em for the uppercase masthead. Size range: masthead 1.25rem, article titles clamp(2.4rem, 5vw, 4.8rem), pull-quotes 1.6rem.

**Body/Mono: Söhne Mono** (fallback: JetBrains Mono from Google Fonts). Weight 300 for UI labels and footnotes, 400 for deck paragraphs and metadata. Fixed-width character spacing reinforces the technical/measurement quality of quarry documentation. Size: 0.75rem (rail labels), 0.8125rem (footnotes), 0.875rem (deck), never exceeds 1rem.

Body copy uses Cormorant Garamond 400 at 1.125rem, line-height 1.85, max-width 680px. The generous leading creates breathing room analogous to the space between text lines on a printed page.

Banned: Inter, Roboto, Arial, system-ui, Helvetica, any geometric sans-serif. No text-shadow. No gradient fills on type.

## Layout

Single-page long scroll. No routing, no sidebar, no header navigation beyond the masthead.

**Hero section** (100vh): Full-viewport strata bands rendered as absolutely positioned divs with SVG clip-path polygons creating irregular edges. 3–5 bands stacked vertically, each 80–160px tall, filling the viewport with graduated stone tones. Article title overlaid in the primary (widest) band. Deck text below.

**Reading sections** (each min-height 100vh): Centered single column, max-width 680px. Body text flows normally. Pull-quotes break out to 1.4× measure width (approximately 952px), centered, bleeding equally into margins. Section breaks between major divisions use a 3px-tall full-width strip with repeating-linear-gradient alternating #D4C5A9 and #B8A88A at 40px intervals.

**Provenance rail**: position fixed, bottom 0, full width, height 48px, background #1C1917. Flexbox layout: left side shows quarry name and coordinates in Söhne Mono 300 at 0.75rem color #F2EDE8. Right side holds 3–6 circular markers (12px, border 1.5px solid #B8A88A). Gap between markers: 32px.

**Responsive**: Below 768px, the provenance rail rotates to a vertical strip on the right edge (width 36px, full remaining viewport height). Markers stack vertically with 24px gaps. Reading measure reduces to 90vw with 5vw side padding.

## Motion

Three intentional motions, each serving a navigational or atmospheric purpose:

**1. Entrance parallax (strata bands)**
On initial load and on scroll into view, the background strata bands translate horizontally at staggered speeds: band 1 at 0.1× scroll delta, band 2 at 0.15×, band 3 at 0.2×. This creates depth perception — the viewer feels they are looking into a recessed surface. Implemented via transform: translateX() updated on scroll event (passive listener) or requestAnimationFrame. Bands also fade from opacity 0 to 1 with 60ms stagger when entering the viewport (IntersectionObserver threshold 0.1).

**2. Ambient mineral grain (canvas)**
A fixed-position canvas covering the full viewport renders procedural Perlin noise at 2px cell resolution, colored #7A6F5F at globalAlpha 0.035. The noise field's x-offset increments by 0.2px per frame via requestAnimationFrame. Rendered at 50% viewport resolution, scaled up via CSS width/height 100%. Purpose: simulates the way light catches calcite crystal faces on polished marble — a living texture that prevents the page from feeling static without competing with text legibility.

**3. Cut-plane interaction (provenance markers)**
Clicking a marker on the provenance rail triggers a sequence: (a) a pseudo-element draws a 2px diagonal line (#1C1917, rotate -12deg) that sweeps from top-left to bottom-right over 600ms using cubic-bezier(0.22, 0.61, 0.36, 1); (b) as the line completes, the content section below translates down 24px and rotates 0.8deg (transform-origin: top center), revealing a footnote panel with inset box-shadow (0 2px 8px rgba(28,25,23,0.12)); (c) clicking the same marker again reverses both transforms over 400ms. Footnote content is in Söhne Mono 300 at 0.8125rem. Purpose: gives readers a physical gesture (the "cut") to access supplementary material, reinforcing the quarry metaphor.

All three motions respect `prefers-reduced-motion: reduce` — parallax becomes static, grain canvas pauses, cut-plane shows/hides instantly without rotation.

## Constraints

- Single-file HTML/CSS/JS. No build tools, no frameworks, no npm.
- External resources limited to Google Fonts CDN (Cormorant Garamond + JetBrains Mono fallback).
- No external images. All textures are CSS gradients, SVG paths, or canvas-generated.
- Inline JS must be concise — target under 8KB minified equivalent.
- No purple/violet hues anywhere in the palette or generated textures.
- No glassmorphism, no backdrop-filter blur, no neon glows.
- No pill-shaped elements (border-radius > 4px only on provenance markers which are circles).
- No emoji characters in any content.
- No multi-layer box-shadows (single shadow only on revealed footnote panels).
- No hamburger menus, no dropdown nav, no cookie banners.
- Semantic HTML: use <article>, <section>, <aside> for footnotes, <nav> for provenance rail.
- ARIA: markers have role="button", aria-expanded state toggles on click.
- Performance: no layout thrash — all animated properties use transform and opacity only.

## Acceptance Criteria

1. ☐ Strata bands have irregular polygon edges (visible non-rectangular boundaries via clip-path or polygon()).
2. ☐ Scrolling produces visible horizontal parallax displacement across at least 3 background bands at different rates.
3. ☐ Provenance rail remains fixed at viewport bottom during all scroll positions.
4. ☐ Clicking any provenance marker triggers the diagonal cut-plane sweep animation and toggles footnote visibility.
5. ☐ Mineral grain canvas is visible (at low opacity) and animates continuously via requestAnimationFrame.
6. ☐ At least one pull-quote extends wider than the body text column without any card/border/background styling.
7. ☐ Computed styles confirm only Cormorant Garamond and Söhne Mono/JetBrains Mono are loaded — no Inter, Roboto, or Arial.
8. ☐ With prefers-reduced-motion enabled: parallax is disabled, grain canvas does not animate, cut-plane toggles instantly.
9. ☐ No element in the DOM has a purple-family background-color or color value.
10. ☐ The page reads as a cohesive editorial publication — not a SaaS landing, not a newsletter signup, not a dense newspaper grid.
