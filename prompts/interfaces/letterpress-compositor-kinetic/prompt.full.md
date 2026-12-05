## Concept

Kernwell — Letterpress Compositor is a working imposition tool where typography itself becomes the interface. Instead of decorative serif elegance, the physical force of a letterpress is made visible: glyphs compress, flatten, and deepen in ink saturation as the user applies simulated press pressure. Letterform deformation is not ornament—it is functional feedback communicating ink-transfer quality. The tool serves one job: composing and proofing text for print production with tactile visual feedback.

The design language rejects the flat "elegant print shop" cliché. There are no cream backgrounds, no terracotta accents paired with delicate serifs, no vintage illustrations. Instead, the darkness of a press bed (#1A1714) dominates, text glows like fresh ink on paper stock, and the only warm accent (#C4522A) signals active force and commitment.

## Primary Task

Compose text for imposition viewing. The user types/pastes content into the composing stick, adjusts press pressure to evaluate ink depth, clicks words to mark them as transferred, and monitors sheet utilization via the imposition preview. One screen, one task, zero navigation.

## States

**Default (empty)**: Composing stick displays "Begin composing…" in Canela italic 28px at 50% opacity of #6B5E50. Blinking caret at origin position. Pressure at 0. Ink depth bar unfilled. Imposition cells empty (dashed outlines only).

**Active composition**: Text renders as Canela 28px #E8DFD1 spans. Character/line counts update in bottom bar. Imposition preview populates proportionally. Pressure slider responsive.

**Selection**: Words selected via click-drag receive 1px #C4522A outline at 2px offset. Multiple words selectable. Selection persists during pressure adjustment.

**Error (>2000 chars)**: Warning strip appears at composing stick bottom. 1px #C4522A top border, 8% opacity #C4522A background fill. Message in IBM Plex Mono 11px. Overflow characters render at 60% opacity. Deformation continues on all text regardless of overflow.

**Transferred marks**: Previously stamped words display a 3px #C4522A dot below baseline. These dots persist until text is edited.

## Palette

| Role | Hex | Usage |
|------|-----|-------|
| Press bed | #1A1714 | Main background, composing stick canvas |
| Fresh ink | #E8DFD1 | Primary text, active content |
| Press force | #C4522A | Slider thumb, caret, stamps, selections, warnings, ink depth fill |
| Hairline/mute | #6B5E50 | Borders, labels, secondary info, placeholders |

Ink depth gradient range: rgba(196,82,42,0.25) → rgba(196,82,42,0.8). Never reaches full opaque red—preserves legibility of deformed glyphs.

## Type

**Canela** (Cloudflare Fonts or similar):
- Weight 300 for composing stick text (lighter strokes deform more visibly)
- Weight 400 for wordmark
- Italic variant reserved for placeholder/empty state only
- Size: 28px body, 14px wordmark
- Line-height: 1.35 in composing stick
- Never falls back to Georgia, Times, or system serif

**IBM Plex Mono**:
- Weight 400 for data readouts, weight 500 for emphasis labels
- Sizes: 10px (micro-caps labels), 11px (status bar), 13px (numeric readouts)
- Letter-spacing: 0.12em for uppercase labels only
- Used exclusively for non-content UI text

Both loaded with `font-display: swap`. Monospace fallback prevents CLS on chrome elements. System sans-serif fallback acceptable only during font load flash.

## Layout

CSS Grid, full viewport, no scroll on body:
```
┌─────────────────────────────────────────┐
│  Kernwell (wordmark)         [chrome]   │  48px top bar
├────────────────────┬────────────────────┤
│                    │  PRESSURE          │
│  COMPOSING STICK   │  [slider]          │
│                    │                    │
│  (main text area)  │  INK DEPTH         │
│                    │  [bar]             │
│                    │                    │
│                    │  IMPOSITION        │
│                    │  [2×3 grid]        │
├────────────────────┴────────────────────┤
│  142 chars · 8 lines · 2 sheets        │  36px bottom bar
└─────────────────────────────────────────┘
```

Left column: flex-grow 1, min-width 0 (allows text wrap). Right column: fixed 280px. Vertical hairline separator between columns: 1px solid rgba(107,94,80,0.4). Horizontal hairlines separate top/bottom bars.

No border-radius on any element. No padding on the composing stick text area beyond 24px (provides breathing room without card-like containment).

## Motion

**Entrance (page load)**:
Each word in sample text "PRESS THE PAPER INTO THE METAL" slides from translateX(100%) relative to its container. Duration: 300ms per word. Easing: cubic-bezier(0.25, 0.46, 0.45, 0.94). On landing, spring snap activates (damping 0.6, stiffness 180, initial displacement 4px toward next word position). Settles within 120ms. Stagger: 80ms between words. Total entrance sequence: ~800ms.

**Ambient (pressure deformation)**:
Driven by CSS custom property `--pressure` (0 to 1). Applied via `transform` on each character span:
- `scaleY(calc(1 - var(--pressure) * 0.04))`
- Descender characters additionally: `translateY(calc(var(--pressure) * -1.5px))`
- Counter characters: `scaleX(calc(1 - var(--pressure) * 0.03))`
- Stroke accumulation: `text-shadow: 0 0 calc(var(--pressure) * 0.5px) #E8DFD1`

Updates at 60fps during slider drag via rAF loop writing to the custom property on the parent container. Children inherit and compute transforms.

**Interaction (word stamp)**:
On click:
1. Phase 1 — Compression: scaleY animates from 1.0 to 0.94 over 80ms, easing: ease-in
2. Phase 2 — Hold: maintains 0.94 for 40ms
3. Phase 3 — Release: scaleY springs from 0.94 → 1.02 → 1.0 using elastic easing (amplitude 0.02, period 300ms)
4. Concurrent: word's color-interpolated fill shifts toward rgba(196,82,42,0.8) over the full 320ms
5. Post-animation: 3px dot appended below baseline

Total interaction duration: ~520ms including elastic settle.

**Reduced motion**: All three motion categories collapse to instant state changes. No sliding, no spring, no elastic. Pressure deformation snaps immediately to target values without interpolation.

## Constraints

- Deliver as single HTML file with embedded Svelte compilation output, OR as a standalone Svelte component with scoped styles
- Zero external dependencies beyond font CDN
- All transforms via CSS custom properties — no direct inline style manipulation in loops
- Keyboard accessible: slider responds to arrow keys (±5 units), Tab navigates to composing stick
- `prefers-reduced-motion: reduce` disables all non-essential animation
- No images, no SVG illustrations, no icons, no emoji
- No box-shadow, no backdrop-filter, no glass-morphism
- No border-radius (all corners square)
- Maximum DOM nodes for text: one `<span>` per character (enables individual transforms)
- Performance budget: maintaining 60fps with 500 characters under deformation requires transform-only changes (no layout triggers)
- Font subset loading: load Latin Basic + Latin-1 Supplement ranges only

## Acceptance criteria

1. ✓ Product wordmark "Kernwell" visible in top-left chrome, set in Canela, never absent from viewport
2. ✓ Composing stick accepts typed input with visible caret; no native textarea element visible
3. ✓ Pressure slider (0–100) visibly deforms all glyphs proportionally when dragged—descenders flatten, counters narrow—at least 2 distinguishable deformation axes
4. ✓ Ink depth bar fill intensity correlates linearly with slider value
5. ✓ Clicking a word triggers visible Y-scale compression followed by elastic recovery, AND the word receives a permanent transfer mark (dot or color shift)
6. ✓ Four states demonstrable: empty placeholder, active text, selection outline, error warning at >2000 chars
7. ✓ Entrance animation plays on load: words slide in from right with sequential stagger
8. ✓ All four palette colors present and used according to role assignments
9. ✓ Two typefaces only: Canela for content, IBM Plex Mono for chrome/data
10. ✓ No border-radius on any element
11. ✓ No box-shadow anywhere in the interface
12. ✓ prefers-reduced-motion disables entrance slides and elastic stamp, replacing with instant transitions
13. ✓ Imposition preview grid shows 2×3 cells that update proportionally with text length
14. ✓ Bottom status bar shows live character count and line count
15. ✓ No purple hues, no glow effects, no pill shapes, no card containers, no marketing sections present

## Type pairing
Canela (display) + IBM Plex Mono (body/data)
