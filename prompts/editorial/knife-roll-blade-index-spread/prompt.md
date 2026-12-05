# Steel Index — Kurogane Press Monograph Spread

Deliverable: single-file HTML/CSS/JS.

## Concept

You are building a horizontal-scroll editorial spread for **Kurogane Press**, a monographic publisher specializing in Japanese knife-making heritage. The page is not a website — it is a digital vitrine. The metaphor is a *makki* (dark linen) rolling out across a workbench, revealing an array of finished blades laid end-to-end. As the reader scrolls horizontally, each knife transitions from a flat-lay position to a precise vertical stance, rotating on its handle base like a museum object being placed on display. Metallurgical composition data — carbon percentage, Rockwell hardness, steel type, layer count for laminated blades — runs vertically alongside each knife's spine, typeset in monospaced precision that mirrors the grind geometry itself.

The reading hierarchy is: **blade object first, typographic data second, prose commentary third.** No hero image carousel. No CTA button. No newsletter capture. This is a folio spread, and the scroll IS the page turn.

## Brand & Imprint Signal

**Kurogane Press** appears once, top-left, fixed during scroll: the wordmark set in Reckless Neue Display at 14px tracking-wide, all-caps, color #E6E0D4 on the dark ground. Below it, a thin rule (1px, #C0C0C0 at 30% opacity) extends 120px rightward. No logo mark. No icon. The imprint presence is quiet authority — a colophon line, not a brand banner.

## Palette

- **#0D0D0D** — Background. The linen roll ground. Near-black with zero warmth. Apply as `body` background. Add a subtle CSS noise texture overlay (opacity 0.03, using a tiny inline SVG `<feTurbulence>` filter) to simulate woven fabric grain without loading an image.
- **#C0C0C0** — Steel / data ink. Used for: metallurgy figures, axis labels, the thin rule under the imprint, knife blade gradients (as the lighter stop in a linear-gradient simulating polished steel).
- **#E6E0D4** — Warm paper / primary text. Used for: body prose, pull-quote text, the Kurogane Press wordmark. A warm off-white that reads as aged paper against the dark ground.
- **#4A3728** — Handle wood / accent. Used sparingly: knife handle fills, hover-state underline on interactive elements, the active chapter indicator in the sticky rail.
- **#FFFFFF** — Specular highlight only. A single 2px-wide pseudo-element gradient stop on each blade simulating a light catch along the edge. Never used as text color or large fill.

No other colors. No purple. No gradients outside the blade simulation. No box-shadows except one permitted use: a 1px offset drop-shadow (#0D0D0D) beneath each knife object to seat it on the linen.

## Typography

- **Display / Headlines:** Reckless Neue (Google Fonts fallback: `Reckless`, weight 400). Set at 48–72px for section titles. Tracking: -0.02em. Color: #E6E0D4. Use for: "The Gyuto," "The Yanagiba," section headers within the spread. Never bold. Never italic.
- **Data / Labels / UI:** Söhne Mono (fallback: `'SF Mono', 'Fira Code', monospace`). Set at 11–13px. Line-height 1.5. Color: #C0C0C0. Use for: carbon content, HRC values, steel names (Aogami #2, Shirogami #1, VG-10), layer counts, axis tick marks. This typeface carries the entire data layer.
- **Body prose:** Reckless Neue at 16px, line-height 1.7, max-width 42ch. Color: #E6E0D4 at 85% opacity. Used for short commentary blocks between knife groups — never more than 3 sentences per block.

Load fonts via Google Fonts link tags. If Reckless Neue is unavailable, fall back to `'Playfair Display', serif`. If Söhne Mono is unavailable, fall back to `'JetBrains Mono', monospace`.

## Layout Architecture

### Horizontal Scroll Container

The entire page scrolls **horizontally**. Implementation: a wrapper `<div id="roll">` with `overflow-x: auto; overflow-y: hidden; white-space: nowrap; height: 100vh; width: 100vw; scroll-behavior: smooth;`. Inside, child sections are laid out with `display: inline-block; vertical-align: top; min-width: 100vw; height: 100vh;`. Each section represents one "spread" — one knife or one data panel.

Translate vertical scroll wheel events into horizontal scroll position via JS: `window.addEventListener('wheel', e => { container.scrollLeft += e.deltaY; })`. Prevent default on wheel. On touch devices, allow native horizontal swipe.

### Sticky Chapter Rail

Fixed to the left edge, vertically centered. A narrow column (width: 48px) containing small numbered ticks (01, 02, 03…) in Söhne Mono 10px, #C0C0C0 at 40% opacity. The current spread's number brightens to #4A3728 and scales to 1.2x. Clicking a tick scrolls to that spread. The rail updates via IntersectionObserver watching each spread section.

### Knife Object Rendering

Each knife is rendered as a pure CSS/SVG shape — no photographs. Construct each blade using an inline `<svg>` with a `<path>` defining the knife profile (gyuto curve, yanagiba length, etc.). Fill the blade path with a `<linearGradient>` from #C0C0C0 to #FFFFFF (the specular stop at 95% along the edge). The handle is a separate `<rect>` or `<path>` filled #4A3728. Total SVG viewBox should be proportioned to the real knife's aspect ratio (e.g., a 240mm gyuto at roughly 18:1 width:height).

Position each knife SVG absolutely within its spread section. Default state: rotated 90° (lying flat on the linen). Active state: rotated 0° (standing vertical). Transition: `transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)` — this gives the 0.2s overshoot settle described in the motion spec.

### Data Column

To the right of each standing knife, a vertical text block in Söhne Mono displays:
```
STEEL:    AOGAMI #2
CARBON:   1.20%
HRC:      62–63
LAYERS:   CLAD (3)
EDGE:     15° BEVEL
```
Aligned left, with labels in #C0C0C0 at 60% opacity and values in #C0C0C0 at 100%. Vertical rhythm: 24px between rows. This block fades in (opacity 0→1, 0.3s ease) after the knife finishes its rotation animation.

### Pull Quotes

Between knife spreads, occasional pull-quotes appear. These are NOT cards. They are bare type: Reckless Neue, 32px, #E6E0D4, left-aligned, with a 2px left border in #4A3728 extending the full height of the quote. Attribution line below in Söhne Mono 11px, #C0C0C0. Example: "The edge is not made by the stone. It is revealed." — Prof. Takeshi Saji

### Spread Count

Build exactly **5 spreads**: (1) Opening — single knife tip visible, title "Steel Index" in Reckless Neue 72px, subtitle in Söhne Mono "A Metallurgical Folio · Kurogane Press · 2024". (2) Gyuto spread. (3) Yanagiba spread. (4) Data comparison spread — two knives side by side with overlapping data columns. (5) Colophon — Kurogane Press imprint info, edition number, printer credit, all in Söhne Mono 12px.

## Motion Specifications

1. **Entrance (Spread 1):** On load, the knife SVG starts translated 200px to the right (off-screen) and slides left over 1.2s with `ease-out`. Only the tip is visible at rest — the remaining 80% of the blade sits beyond the viewport edge, inviting scroll.

2. **Rotation Snap (Spreads 2–4):** When a spread enters the viewport (IntersectionObserver threshold 0.5), the knife transitions from `rotate(90deg)` to `rotate(0deg)` with `transform-origin: bottom center` (handle base). Duration 0.4s, easing `cubic-bezier(0.34, 1.56, 0.64, 1)`. This creates a slight overshoot past vertical, then settle — mimicking the physical weight of placing a knife upright.

3. **Hover Shimmer:** On `mouseenter` of any knife SVG, apply a CSS `filter: blur()` to a pseudo-element positioned along the blade edge. The pseudo-element is a 2px-wide strip of #FFFFFF. Animate its `blur()` from 0px to 4px and back over 0.3s (`ease-in-out`). Remove on `mouseleave`. This simulates light catching a freshly stropped bevel.

4. **Scroll-linked parallax on linen texture:** The noise overlay shifts 2px horizontally relative to scroll position, creating the illusion that the linen is physically moving under the knives. Implement via `background-position-x` updated on scroll event.

## Hard Constraints

- NO images loaded from external URLs. All visuals are CSS/SVG inline.
- NO external JS libraries. Vanilla JS only.
- NO `alert()`, `console.log()` in production code.
- NO responsive breakpoint below 1024px — this is a desktop-first folio. Below 1024px, show a centered message in Söhne Mono: "This folio requires a wider viewport."
- NO emoji anywhere.
- NO border-radius on any element except the knife handle (border-radius: 2px max).
- NO `font-weight: bold` anywhere. Reckless Neue does not need it.
- NO multiple shadows stacked. One shadow per element maximum.
- NO auto-playing animations. All motion is scroll-triggered or interaction-triggered.
- The horizontal scroll must feel intentional — add a thin 2px progress bar at the very bottom of the viewport (position: fixed, bottom: 0, height: 2px, background: #4A3728, width scales with scroll progress).

## Acceptance Criteria

- [ ] Page scrolls horizontally via mouse wheel (vertical wheel input mapped to horizontal scroll).
- [ ] Exactly 5 distinct spreads are present and navigable via the sticky chapter rail.
- [ ] Each knife SVG rotates from 90° to 0° when its spread enters the viewport, with visible overshoot.
- [ ] Hovering a knife produces a brief white blur shimmer along the blade edge (4px, 0.3s, self-dismissing).
- [ ] Metallurgy data appears in Söhne Mono (or fallback monospace) with correct alignment and fade-in timing.
- [ ] Kurogane Press wordmark is visible top-left, fixed during scroll, with the thin rule beneath it.
- [ ] Progress bar at viewport bottom reflects horizontal scroll position.
- [ ] No external image requests in the Network tab.
- [ ] No console errors or warnings.
- [ ] Noise texture is visible on close inspection but does not obscure content.
- [ ] Below 1024px viewport width, the "wider viewport" message appears instead of the folio.
