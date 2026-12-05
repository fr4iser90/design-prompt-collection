# Seam & Vein — Lithos Review

Deliverable: single-file HTML/CSS/JS.

Build an editorial publication page for **Lithos Review**, a quarterly architecture criticism journal whose structural metaphor is the geological cross-section of a marble quarry block. Every article is framed as a "block extraction" — the stone's natural veining, color banding, and stratigraphic layers directly encode editorial hierarchy. This is not decorative theming; the layout geometry derives from how a quarry worker reads a block before cutting.

## Brand Identity

The masthead reads **LITHOS REVIEW** set in Cormorant Garamond at 700 weight, letter-spacing 0.12em, uppercase. Below it a thin rule in #7A6F5F spans the measure width. The imprint signal is quiet and material — no logo mark, no icon. The type itself is the brand.

## Page Structure

The viewport opens on a full-height hero section representing the top face of a quarry block. Three to five horizontal strata bands fill the background, each band 80–160px tall, colored in graduated tones from #F2EDE8 (surface) through #D4C5A9 (mid-strata) to #B8A88A (deep). Band edges are slightly irregular — use SVG clip-paths or CSS polygon() with 6–10 vertices per edge to simulate natural fracture lines rather than straight horizontal rules. These bands carry parallax: on scroll, they translate horizontally at staggered rates (0.1×, 0.15×, 0.2× of scroll delta) creating the sensation of peering into a cut face.

The article title sits inside the widest vein band. Set in Cormorant Garamond 300 italic, size clamp(2.4rem, 5vw, 4.8rem), color #1C1917. A short deck paragraph follows in Söhne Mono 400 at 0.875rem, line-height 1.7, max-width 52ch, color #7A6F5F.

Below the hero, the reading area uses a single-column measure (max-width 680px, centered). Body copy is Cormorant Garamond 400 at 1.125rem, line-height 1.85. Pull-quotes break the column: they span 1.4× the measure width, bleeding left and right equally, set in Cormorant Garamond 300 italic at 1.6rem with generous 0.3em vertical padding. No card borders, no background fills — the pull-quote exists purely as typographic scale contrast against body text.

Section breaks between major article divisions use a thin horizontal band of alternating strata colors (3px height, repeating linear-gradient of #D4C5A9 and #B8A88A at 40px intervals) spanning the full viewport width.

## Provenance Rail

A sticky horizontal bar fixed to the bottom of the viewport (height 48px, background #1C1917, z-index 100) displays the current article's quarry provenance. Left-aligned: quarry name and region in Söhne Mono 300 at 0.75rem, color #F2EDE8. Right-aligned: three to six circular markers (12px diameter, border 1.5px solid #B8A88A, fill transparent) representing different extraction depths or footnote layers. Markers are spaced 32px apart. On hover, a marker fills with #B8A88A and scales to 1.3× over 200ms ease-out.

When a marker is clicked, a **cut-plane animation** fires: a diagonal line (2px, #1C1917, rotated -12°) sweeps from the top-left to bottom-right of the current viewport over 600ms using a custom cubic-bezier(0.22, 0.61, 0.36, 1). As the line passes, content below it shifts downward by 24px and rotates 0.8° clockwise (transform-origin: top center), revealing a footnote panel that was hidden beneath. The footnote panel has a subtle inset shadow (0 2px 8px rgba(28,25,23,0.12)) and contains text in Söhne Mono 300 at 0.8125rem. Clicking again reverses the animation.

## Mineral Grain Ambient Texture

Behind all text columns, a canvas element (position: fixed, full viewport, opacity 0.035, pointer-events: none) renders a procedural mineral grain pattern. Use Perlin noise sampled at 2px resolution, colored in #7A6F5F on transparent. Animate the noise field's x-offset by 0.2px per frame (requestAnimationFrame loop). This creates the subtle impression of light moving across calcite crystal faces without distracting from readability. The canvas must not exceed 3% GPU memory — render at half viewport resolution and scale up with CSS.

## Typography Rules

- Display/headlines: Cormorant Garamond (Google Fonts), weights 300 and 700 only.
- Body/UI/mono: Söhne Mono (or fallback to JetBrains Mono via Google Fonts if Söhne unavailable), weights 300 and 400.
- Never use Inter, Roboto, Arial, system-ui, or any sans-serif UI font.
- All body text color: #1C1917 on #F2EDE8 background.
- Accent/muted text: #7A6F5F.
- No text shadows, no gradient text fills.

## Scroll Behavior

Scrolling drives the page like turning pages of a folio. Each article section is min-height: 100vh. IntersectionObserver triggers entrance animations on each section: strata bands fade in from opacity 0 to 1 over 400ms with a 60ms stagger per band. The title within each section slides up 16px simultaneously.

## Hard Constraints

- No purple gradients, no glow effects, no glassmorphism.
- No cream+terracotta+serif cliché — palette is stone-grey warm (#F2EDE8 base, #7A6F5F accent, #1C1917 ink).
- No multi-column newspaper grid. Single measure only.
- No pill-shaped buttons, no emoji, no drop shadows beyond the specified footnote inset.
- No external images required — all visual texture is CSS/SVG/canvas generated.
- Responsive: below 768px, provenance rail stacks vertically on the right edge (width 36px, markers stack top-to-bottom).
- Total JS bundle inline under 8KB minified equivalent.
- Accessibility: all interactive elements have aria-labels; cut-plane animation respects prefers-reduced-motion (skip rotation, show/hide instantly).

## Acceptance Checklist

1. Strata bands render with irregular edges (not straight rectangles).
2. Parallax horizontal shift is visible on scroll for at least 3 bands.
3. Provenance rail is sticky at viewport bottom and shows quarry metadata.
4. Clicking a rail marker triggers the diagonal cut-plane sweep and reveals/hides footnote content.
5. Mineral grain canvas animates continuously at low opacity behind content.
6. Pull-quotes bleed wider than body measure without card styling.
7. Typography uses only Cormorant Garamond and Söhne Mono (or JetBrains Mono fallback).
8. prefers-reduced-motion disables parallax, grain animation, and cut-plane rotation.
9. No banned fonts, no purple hues, no glassmorphism, no pill shapes present in DOM.
10. Page functions as a single cohesive editorial spread — not a dashboard, not a landing page, not a newsletter.
