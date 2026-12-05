## Concept

Steel Index is a horizontal-scroll monographic folio for **Kurogane Press**, a fictional publisher of Japanese cutlery studies. The digital spread replaces the printed plate index found in traditional knife-maker monographs: instead of turning pages, the reader unrolls a dark linen surface (makki cloth) that reveals each blade in sequence. The core spatial metaphor is a workshop bench viewed from above — knives laid flat become upright as they are "examined," and their metallurgical specifications float beside them like annotations from a master smith's ledger.

This is NOT a product page, NOT an e-commerce catalog, NOT a wellness-brand zen experience. It is a publication artifact: precise, restrained, and object-obsessed. The tone is closer to a Natural History specimen plate than a food blog. Every design decision serves the relationship between **object** (the knife) and **data** (the steel composition).

The horizontal format is chosen deliberately: it breaks the vertical scroll convention of editorial sites and forces a pace of examination — one knife at a time, left to right, as if walking along a museum case. The scroll speed should feel deliberate, not snappy. Use `scroll-behavior: smooth` and consider capping scroll velocity via JS if needed.

## Palette

Five colors, strictly enforced:

| Hex | Role | Usage |
|-----|------|-------|
| #0D0D0D | Ground | Body background, knife drop-shadow, negative space |
| #C0C0C0 | Steel Ink | Data typography, blade gradient (primary stop), axis rules |
| #E6E0D4 | Paper White | Body prose, headlines, imprint wordmark |
| #4A3728 | Handle Wood | Knife handles, active rail indicator, progress bar, quote borders |
| #FFFFFF | Specular | Blade edge highlight only (max 2px width), hover shimmer |

Background treatment: #0D0D0D with an SVG `<feTurbulence>` noise filter applied as a pseudo-element overlay at opacity 0.03. This simulates the micro-texture of woven linen without any image dependency. The turbulence should have `baseFrequency="0.9"` and `numOctaves="4"` for fine grain.

No color may be introduced outside this palette. No opacity variations that shift hue. Gradients are permitted ONLY on knife blade SVGs (simulating polished steel) and the hover shimmer effect.

## Type

Two typefaces, two roles:

**Reckless Neue** (weight 400 only) — Display and prose voice. Loaded from Google Fonts. Fallback stack: `'Playfair Display', Georgia, serif`. Used for:
- Section titles ("The Gyuto", "The Yanagiba") at 48–72px, tracking -0.02em
- Body prose at 16px, line-height 1.7, max-width 42ch
- Pull quotes at 32px
- The main title "Steel Index" at 72px on the opening spread

Never set in bold. Never set in italic. The font's inherent contrast provides all necessary emphasis.

**Söhne Mono** (weight 400) — Data and structural voice. Fallback stack: `'JetBrains Mono', 'SF Mono', 'Fira Code', monospace`. Used for:
- All metallurgical data (steel name, carbon %, HRC, layers, edge angle) at 12px
- Chapter rail numbers at 10px
- Imprint colophon text at 12px
- Quote attributions at 11px
- The viewport-too-narrow message

Line-height for mono: 1.5. Letter-spacing: 0.02em for readability at small sizes.

No third typeface. No system-ui. No Inter. No Roboto.

## Layout

### Viewport Structure

- Full viewport height (100vh), full viewport width (100vw)
- Horizontal scroll container: `#roll` div, `overflow-x: auto`, `overflow-y: hidden`
- Each spread is `min-width: 100vw`, `height: 100vh`, `display: inline-block`, `vertical-align: top`
- Wheel event listener maps `deltaY` to `scrollLeft` increment

### Fixed Elements

- **Imprint** (top-left, z-index 10): "KUROGANE PRESS" in Reckless Neue 14px uppercase, tracking 0.08em, color #E6E0D4. Below: 1px rule, 120px wide, #C0C0C0 at 30% opacity.
- **Chapter Rail** (left edge, vertically centered, z-index 10): Column of numbered ticks 01–05 in Söhne Mono 10px. Inactive: #C0C0C0 at 40%. Active: #4A3728, scale(1.2). Spacing: 32px between ticks.
- **Progress Bar** (bottom edge, z-index 10): 2px height, #4A3728, width = `(scrollLeft / maxScroll) * 100vw`.

### Spread Contents

**Spread 1 — Opening:**
- Title "Steel Index" centered vertically, left-aligned at 20vw from left edge
- Subtitle below in Söhne Mono 12px: "A Metallurgical Folio · Kurogane Press · MMXXIV"
- Single knife SVG: only the tip visible at the right viewport edge (translated 80% off-screen)
- Entrance animation: tip slides in from right over 1.2s ease-out

**Spread 2 — Gyuto:**
- Full gyuto knife SVG, centered in viewport
- Rotates from 90° to 0° on intersection
- Data column to the right: STEEL / CARBON / HRC / LAYERS / EDGE
- Short prose block (2 sentences max) below the data

**Spread 3 — Yanagiba:**
- Same structure as Spread 2, different knife profile (longer, thinner)
- Different steel data (Shirogami #1, lower carbon, higher HRC)

**Spread 4 — Comparison:**
- Two knives side by side, both vertical
- Data columns interleaved between them
- Visual overlap encouraged: the blades' tips extend toward each other

**Spread 5 — Colophon:**
- Kurogane Press information in Söhne Mono 12px
- Edition number, printer, paper stock reference
- No knife objects. Text only. Generous whitespace.

### Knife SVG Construction

Each knife is an inline SVG with:
- `<defs>` containing a `<linearGradient id="steel-N">` from #C0C0C0 (0%) to #FFFFFF (95–100%, as a 2px-equivalent stop)
- A `<path>` for the blade profile (hand-drawn bezier curves matching real knife geometry)
- A `<rect rx="2">` for the handle, filled #4A3728
- Overall `viewBox` proportional to real dimensions (gyuto ~18:1, yanagiba ~22:1)
- `transform-origin: bottom center` for rotation animation
- Drop shadow: `filter: drop-shadow(1px 1px 0 #0D0D0D)` — single, 1px offset

### Pull Quotes

Appearing between spreads (not inside them) as transitional panels:
- Bare type, no card/container
- Left border: 2px solid #4A3728, full height of text block
- Text: Reckless Neue 32px, #E6E0D4
- Attribution: Söhne Mono 11px, #C0C0C0, preceded by em dash

## Motion

All motions are scroll-triggered or interaction-triggered. Nothing auto-plays on loop.

1. **Entrance Slide (Spread 1):**
   - Trigger: page load
   - Property: `transform: translateX(200px)` → `translateX(0)`
   - Duration: 1.2s
   - Easing: `cubic-bezier(0.25, 0.46, 0.45, 0.94)` (ease-out)
   - Result: knife tip settles at right edge, partially visible

2. **Rotation Snap (Spreads 2–4):**
   - Trigger: IntersectionObserver, threshold 0.5
   - Property: `transform: rotate(90deg)` → `rotate(0deg)`
   - Transform-origin: `bottom center` (handle base)
   - Duration: 0.4s
   - Easing: `cubic-bezier(0.34, 1.56, 0.64, 1)` (overshoot + settle)
   - Reverse: when spread exits viewport (threshold < 0.2), knife returns to 90° over 0.3s ease-in

3. **Data Fade-In (Spreads 2–4):**
   - Trigger: same IntersectionObserver as rotation, delayed 0.3s
   - Property: `opacity: 0` → `opacity: 1`
   - Duration: 0.3s
   - Easing: `ease`

4. **Hover Shimmer:**
   - Trigger: `mouseenter` on knife SVG
   - Target: pseudo-element `::after` on the SVG container, positioned along blade edge
   - Property: `filter: blur(0px)` → `blur(4px)` → `blur(0px)`
   - Duration: 0.3s total (0.15s expand, 0.15s contract)
   - Easing: `ease-in-out`
   - Cleanup: remove on `mouseleave` or after animation completes

5. **Linen Parallax:**
   - Trigger: scroll event on `#roll`
   - Property: `background-position-x` of noise overlay
   - Offset: 2px per 100px scrolled (subtle)
   - Creates illusion of cloth moving under objects

6. **Rail Tick Activation:**
   - Trigger: IntersectionObserver per spread
   - Property: `color` transition + `transform: scale(1)` → `scale(1.2)`
   - Duration: 0.2s
   - Easing: `ease-out`

## Constraints

- Single-file HTML/CSS/JS. No build tools, no frameworks, no npm packages.
- No external images. All visuals are inline SVG or CSS-generated.
- No external JS libraries. Vanilla JavaScript only.
- No `alert()`, `confirm()`, `prompt()`.
- No `console.log()` in final output.
- No responsive breakpoints below 1024px. Show locked message instead.
- No emoji characters anywhere in markup or content.
- No `border-radius` exceeding 2px on any element.
- No `font-weight: bold` or `font-weight: 700` anywhere.
- No stacked box-shadows (maximum one shadow per element).
- No auto-playing looping animations.
- No purple hues, no blue hues, no green hues outside the defined palette.
- No glassmorphism, no neumorphism, no soft-UI.
- No hamburger menus, no navigation bars, no footer links.
- Fonts loaded via Google Fonts `<link>` tags only (no @font-face with external files).
- Maximum file size target: under 50KB (inline everything, keep SVG paths concise).
- Accessibility: all interactive elements (rail ticks) must have `role="button"` and `tabindex="0"` with keyboard Enter/Space activation.
- Performance: no layout thrashing in scroll handlers. Use `requestAnimationFrame` for scroll-linked updates.

## Acceptance criteria

- [ ] Page loads and immediately shows Spread 1 with the knife tip sliding in from the right edge over ~1.2s.
- [ ] Mouse wheel (vertical) scrolls the page horizontally. Direction feels natural (scroll down = move right).
- [ ] Five distinct spreads exist and are reachable by scrolling.
- [ ] Sticky chapter rail on the left shows 5 numbered ticks; clicking any tick scrolls to that spread.
- [ ] Active tick is visually distinct (#4A3728, scaled up) and updates as user scrolls.
- [ ] Each knife SVG (Spreads 2–4) rotates from horizontal (90°) to vertical (0°) when its spread enters the viewport, with visible overshoot in the animation.
- [ ] Knives return to horizontal when their spread leaves the viewport.
- [ ] Metallurgy data blocks fade in after knife rotation completes (delayed ~0.3s).
- [ ] Hovering any knife SVG triggers a brief white blur shimmer along the blade edge (~4px, ~0.3s, self-resolving).
- [ ] Kurogane Press wordmark is fixed top-left with a thin rule beneath it, visible on all spreads.
- [ ] Progress bar at viewport bottom (2px, #4A3728) grows/shrinks with horizontal scroll position.
- [ ] Linen noise texture is subtly visible on the dark background.
- [ ] Pull quotes appear as bare type with left border — not inside cards or containers.
- [ ] Zero external image requests in browser Network tab.
- [ ] Zero console errors or warnings.
- [ ] Below 1024px viewport width, a centered Söhne Mono message appears instead of the folio content.
- [ ] No emoji, no purple, no bold text, no border-radius > 2px anywhere in computed styles.
- [ ] Keyboard users can activate chapter rail ticks with Tab + Enter.

## Type pairing
Söhne Mono + Reckless Neue
