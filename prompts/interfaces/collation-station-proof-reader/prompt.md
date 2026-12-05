Build a single-page HTML tool called **Collation Station** — a collation proofing interface for bookbinders and print-production operators who need to verify page-sequence integrity across signature gatherings (quires). The brand wordmark is **Folio Check**, rendered small in the top-left chrome area.

---

## Layout Structure

The viewport divides into three zones separated by hairline rules (1px, color #D4CFC6):

1. **Left Rail — Source Page Pool (width: 220px fixed):** A vertically scrollable strip containing draggable page thumbnails arranged in gathering order. Each thumbnail is a small rectangle (aspect ratio ~3:4) showing a monospaced folio label (e.g., "f.1r", "f.1v", "f.2r") set in IBM Plex Mono 11px. Thumbnails sit flush against the left edge with 8px horizontal padding. Unplaced pages are fully opaque; placed pages dim to 40% opacity and lose their drag handle affordance.

2. **Center Canvas — Sequencing Columns (flex-grow):** Two or more vertical drop-columns representing the operator's working sequence. Default state shows one empty column with a dashed hairline border and centered placeholder text: "Drop pages here to begin collation" in Libre Baskerville italic, 14px, color #6B6560. When pages are dropped, they stack vertically as full-width rows (height: 48px each) showing the folio label left-aligned and a thin left-edge color bar indicating validation status. Maximum visible height before internal scroll: calc(100vh - 120px).

3. **Right Panel — Quire Diagram (width: 180px fixed):** A live-updating structural diagram showing the expected gathering structure. Rendered as nested rectangles with fold-mark indicators (small triangles at midpoint of each rectangle edge). Below the diagram, a compact ledger table lists: Gathering ID | Expected Folios | Placed Folios | Status. Status uses only two states per row: ✓ (color #2C2A27) or ✗ (color #B5312C). Numbers are IBM Plex Mono 12px.

---

## Interaction Mechanics

**Drag and Drop:** Pages from the left rail can be dragged into center columns. Use pointer events (not native HTML5 drag API) for smooth control. On drag start, the thumbnail lifts with a subtle scale(1.04) and gains a 1px solid #2C2A27 border. On drop, it settles into the target column at the insertion point with a 1px overshoot animation (translateY 2px above final position, then snap down over 120ms ease-out).

**Live Validation:** As pages land in the sequence, the tool immediately checks:
- Sequential continuity (folio numbers increment correctly)
- Recto/verso pairing (odd = recto, even = verso, alternating r/v suffixes)
- Expected count per gathering matches placed count

Errors are flagged inline: a mis-ordered page gets a red (#B5312C) left-edge bar (3px wide) and a small annotation appears to its right in IBM Plex Mono 11px reading something like "skip: f.3r missing" or "dup: f.5v already at position 4". The error annotation has no background — it floats on the stock-colored surface like a pencil marginal note.

**Reorder:** Pages already in a column can be dragged to reorder within that column. During reorder, adjacent items shudder ±1px horizontally (two oscillations over 180ms total) then settle.

**Clear Column:** A small text button "Clear" appears below each populated column in Libre Baskerville 12px, color #6B6560. Clicking it removes all placed pages back to the rail with reverse-stagger animation.

---

## States

- **Default (empty):** Left rail populated with sample gathering data (generate a 4-gathering octavo format: 32 leaves, labeled f.1r through f.32v). Center canvas shows one empty column with placeholder text. Right panel shows the full expected structure diagram with all counts at zero placed.

- **Selection:** Hovering a thumbnail in the rail adds a 1px solid #2C2A27 outline. Hovering a placed page in a column highlights its corresponding rectangle in the right-panel diagram with a 1px solid #B5312C outline.

- **Empty (all placed):** When every page is placed and valid, the right panel ledger shows all ✓ marks. A single-line footer message appears below the columns: "Collation complete — 4 gatherings verified" in Libre Baskerville 13px, color #2C2A27.

- **Error state:** Any skip or duplicate triggers persistent red annotations. If the operator clicks a red annotation, the offending page's source location flashes in the left rail with a brief 600ms pulse (opacity oscillates between 0.4 and 1.0 twice).

---

## Visual Language

- **Background:** Warm grey stock #E8E4DD for the main workspace. Slightly lighter #F5F2EC for the left rail and right panel backgrounds, creating subtle tonal separation without hard borders beyond the hairlines.
- **Ink:** Primary text and UI elements in #2C2A27 (near-black warm ink).
- **Accent/Error:** #B5312C used exclusively for error flags, mismatch indicators, and validation failures. Never decorative.
- **Muted:** #6B6560 for secondary text, placeholders, and inactive elements.
- **Hairlines and dividers:** #D4CFC6, always 1px.
- **No gradients, no box-shadows except the ambient north-light sweep.** No border-radius larger than 2px on any element. No rounded buttons. This is a flat, precise instrument.
- **Ambient motion:** A pseudo-element overlay casts a very subtle diagonal gradient shadow (from transparent to rgba(44,42,39,0.03)) that rotates slowly across the workspace on a 12-second loop, simulating north light shifting through a workshop window. Must not interfere with readability.

---

## Typography

- **Libre Baskerville** (Google Fonts): All headings, labels, instructional text, status messages. Weights: 400, 700, 400i.
- **IBM Plex Mono** (Google Fonts): All folio labels, numbers in the ledger, error annotations, technical readouts. Weight: 400, 500.
- Minimum size anywhere: 11px. No exceptions.

---

## Hard Constraints

- Single HTML file, vanilla JS or minimal framework acceptable.
- No external dependencies beyond Google Fonts CDN.
- No emoji anywhere in the interface.
- No purple, no glow effects, no glassmorphism, no neumorphism.
- No dashboard-widget layout — this is one focused task surface.
- Drag-and-drop must work with pointer events for touch compatibility.
- All validation logic runs client-side on drop/reorder events.
- Sample data must be generated programmatically (octavo format, 4 gatherings of 8 leaves each).
- The tool must function without any backend — purely local state management.
- Test that rapid successive drops don't cause race conditions in validation display.

---

## Acceptance Criteria

1. Left rail displays 32 draggable folio thumbnails in correct gathering order on load.
2. Dropping a page into the center column renders it as a 48px row with correct folio label.
3. Intentionally skipping a page (e.g., placing f.2r then f.4r) triggers a red error annotation reading "skip: f.3r missing" within 50ms of drop.
4. Duplicating a page placement triggers a red annotation reading "dup: f.Xv already at position N".
5. Right panel ledger updates its placed-folio count and status symbol on every drop event.
6. Clear button returns all pages to the rail and resets the ledger to zero.
7. Ambient north-light shadow animates continuously at approximately 12s period without causing layout shift.
8. No element exceeds 2px border-radius. No box-shadow on interactive elements.
9. All text meets minimum 11px rendered size.
10. Interface remains usable at 1024px viewport width without horizontal overflow.
