## Concept

Collation Station is a working production tool for bookbinders and print-shop operators. Its sole purpose: verify that gathered signatures contain the correct folios in the correct sequence before binding. The visual language derives from the physical environment where collation happens — a well-lit workbench with north-facing windows casting even, cool light across warm grey paper stock. Annotations appear as if made with a hard pencil in margins. Fold marks and gathering structures are represented with the precision of a trade diagram, not an infographic.

The brand identity is **Folio Check** — a small wordmark in the chrome bar, set in Libre Baskerville 700 at 14px. It should feel stamped onto the tool rather than floating above it.

This is not a reading app, not a library browser, not a cozy stationery experience. It is an industrial verification instrument that happens to live in a material world of paper and pencil.

## Primary task

Verify page-sequence integrity across signature gatherings. The operator drags individual folio thumbnails from a source pool into sequencing columns, building the expected physical order. The tool validates continuity, recto/verso alternation, and count-per-gathering in real time, flagging discrepancies with inline error annotations.

One view. One task. No navigation away from the collation surface.

## States

**Default (empty workspace):**
- Left rail populated with 32 draggable thumbnails representing a standard octavo format (4 gatherings × 8 leaves, labeled f.1r through f.32v)
- Center canvas shows one empty drop-column with dashed hairline border and italic placeholder: "Drop pages here to begin collation"
- Right panel displays the full expected gathering diagram with all placed-counts at zero

**Active (pages being placed):**
- Placed thumbnails dim to 40% opacity in the rail
- Center column fills with 48px rows, each showing folio label and left-edge status bar
- Right panel ledger updates incrementally

**Selection (hover/focus):**
- Rail thumbnail hover: 1px solid #2C2A27 outline
- Placed row hover: corresponding diagram rectangle gets 1px solid #B5312C outline
- Error annotation click: source thumbnail pulses opacity twice over 600ms

**Complete (all pages placed, no errors):**
- All ledger rows show ✓ in #2C2A27
- Footer message: "Collation complete — 4 gatherings verified" in Libre Baskerville 13px

**Error (skips or duplicates detected):**
- Offending rows get 3px red (#B5312C) left-edge bar
- Inline annotation in IBM Plex Mono 11px appears to the right of the row
- Ledger shows ✗ in #B5312C for affected gatherings
- Errors persist until corrected by reordering or removing the problematic entry

## Palette

| Role | Hex | Usage |
|------|-----|-------|
| Surface (bg) | #E8E4DD | Main workspace background |
| Surface light | #F5F2EC | Left rail and right panel backgrounds |
| Ink | #2C2A27 | All primary text, active elements, borders |
| Accent/Error | #B5312C | Validation failures, error bars, mismatch indicators only |
| Muted | #6B6560 | Placeholder text, inactive labels, secondary information |
| Hairline | #D4CFC6 | Dividers, column borders, structural lines |

No other colors permitted. No gradients except the ambient light overlay (which uses rgba(44,42,39,0.03) maximum opacity).

## Type

**Display / Headings / Labels:** Libre Baskerville (weights 400, 700, 400italic)
- Brand wordmark: 14px, 700 weight
- Placeholder text: 14px, italic
- Status messages: 13px, 400
- Column headers (if present): 12px, 700

**Technical / Data:** IBM Plex Mono (weights 400, 500)
- Folio labels on thumbnails: 11px, 400
- Folio labels in placed rows: 12px, 500
- Ledger numbers: 12px, 400
- Error annotations: 11px, 400

Minimum rendered size anywhere: 11px. No exceptions for decorative reasons.

## Layout

Three-zone horizontal split, full viewport height:

- **Left Rail:** Fixed 220px width. Vertical scroll. Contains source page thumbnails stacked vertically with 6px gap. Each thumbnail: ~60×80px rectangle with folio label centered inside. Background #F5F2EC.

- **Center Canvas:** Flex-grow, fills remaining space minus right panel. Contains one or more drop-columns. Columns are separated by 24px horizontal gutters with a 1px #D4CFC6 vertical rule between them. Each column max-height: calc(100vh - 120px), overflow-y auto internally. Background #E8E4DD.

- **Right Panel:** Fixed 180px width. Contains quire diagram (top) and ledger table (bottom). Background #F5F2EC. Separated from center by 1px #D4CFC6 rule.

Chrome bar: Full-width, 40px height, sits above the three zones. Contains the Folio Check wordmark left-aligned with 16px padding. Background #E8E4DD, bottom border 1px #D4CFC6.

## Motion

**Entrance — Thumbnail Placement:**
When a page is dropped into a column, it translates from 2px above its final Y position to 0px over 120ms with ease-out timing. This creates the impression of setting a card down on a desk with slight gravity. Only the dropped item animates; existing items do not shift during this initial placement.

**Ambient — North Light Sweep:**
A pseudo-element (::after on the workspace container) applies a linear-gradient from transparent to rgba(44,42,39,0.03) at approximately 135 degrees. This gradient shifts its position via CSS transform translateX over a 12-second infinite loop, moving from -100% to 100%. Pointer-events: none. Opacity never exceeds 0.03 alpha. Must not trigger layout recalculation (use transform, not position changes).

**Interaction — Paper Resistance Shudder:**
When a page is reordered within a column (moved past another page), both the moved item and its immediate neighbor execute a horizontal oscillation: translateX(+1px → -1px → +1px → 0) over 180ms. This simulates the friction of paper slides against paper. Timing function: ease-in-out. Adjacent items beyond the immediate neighbor remain still.

**Error Pulse:**
When an error annotation is clicked, the corresponding source thumbnail in the left rail oscillates opacity between 0.4 and 1.0, completing two full cycles over 600ms. After completion, it returns to its resting opacity (1.0 if unplaced, 0.4 if placed).

All animations use will-change: transform or will-change: opacity as appropriate. No animation may block user interaction.

## Constraints

- Deliver as a single HTML file. Vanilla JavaScript required — no frameworks, no build tools.
- External resources limited to Google Fonts CDN for Libre Baskerville and IBM Plex Mono.
- No emoji characters anywhere in markup or generated content.
- No border-radius exceeding 2px on any element.
- No box-shadow on any interactive element (buttons, thumbnails, rows). The ambient light overlay is the only shadow-like effect permitted.
- No purple hues, no glow effects, no glassmorphism, no neumorphism, no gradients on surfaces.
- Drag-and-drop implemented via pointer events (pointerdown, pointermove, pointerup) for touch and mouse compatibility.
- All state managed client-side in memory. No localStorage persistence required.
- Sample data generated programmatically: octavo format, 4 gatherings of 8 leaves each (32 total folios).
- Validation logic executes synchronously on every drop or reorder event.
- Rapid successive drops must not produce stale or flickering error states — debounce visual updates to next animation frame if needed.
- Interface must render correctly and remain functional at 1024px minimum viewport width.
- No marketing copy, no hero sections, no onboarding overlays — the tool speaks only through its own mechanics.

## Acceptance criteria

1. ☐ On load, left rail displays exactly 32 draggable folio thumbnails labeled f.1r through f.32v in sequential order.
2. ☐ Folio Check wordmark visible in top-left chrome at all times, set in Libre Baskerville 700 weight.
3. ☐ Dropping a thumbnail into the center column creates a 48px-tall row displaying the correct folio label in IBM Plex Mono.
4. ☐ Placing f.1r then f.2r then f.4r (skipping f.3r/f.3v) produces a visible red annotation within one animation frame of the drop event.
5. ☐ Placing a duplicate folio produces a distinct error annotation identifying the original position.
6. ☐ Right panel ledger reflects accurate placed-count for each gathering after every state change.
7. ☐ Clear button below a populated column removes all entries and restores thumbnails to full opacity in the rail.
8. ☐ Ambient light animation loops continuously at approximately 12s period with no layout shift or repaint artifacts.
9. ☐ Reorder operation triggers the ±1px shudder on the moved item and its immediate neighbor only.
10. ☐ Zero elements exceed 2px border-radius. Zero elements have box-shadow outside the ambient overlay.
11. ☐ All rendered text is ≥11px computed size.
12. ☐ No console errors on load or during interaction.
13. ☐ Interface does not overflow horizontally at 1024px viewport width.
14. ☐ Color palette uses only the six specified hex values (plus rgba derivatives of those values for the light overlay).
