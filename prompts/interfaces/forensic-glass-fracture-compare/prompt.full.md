## Concept

A forensic-grade split-pane comparison tool used by insurance claims adjusters to evaluate whether submitted accident photos match reference evidence. The core tension is precision versus speed: the reviewer must annotate specific fracture patterns on the claimant's photo, see those annotations mirrored onto the reference image for spatial verification, and then commit to a binary approve-or-deny decision. The interface reads like an evidence locker — dark, clinical, focused — never playful or decorative.

## Primary task

Compare two photographs (reference vs. claimant submission) side by side, annotate specific fracture points on the claimant image, verify those points correspond to plausible breakage patterns on the reference image, then stamp the claim as approved or denied. One task, one view, one decision.

## States

- **Default:** Both panes display loaded images. No annotations exist. Overlay is off. Decision bar buttons are enabled but unstyled-active (no hover glow). Annotation panel below right pane shows empty-list messaging: "No annotations placed — click on the right pane to begin." in Source Serif 4 13px italic, color #6B8F9C.
- **Selection:** One or more annotations placed. Each annotation appears as a circle marker on the right pane with coordinate label. The annotation list panel populates with entries. Corresponding bounding boxes render on the left pane. Clicking a list entry highlights that annotation (thicker stroke, outer glow) and repositions the left-pane bounding box.
- **Empty:** If no image loads in a pane, show a centered fractured-glass line illustration drawn in #3D4255 strokes (simple geometric crack pattern, ~120px tall) above the text "Awaiting evidence upload" in Source Serif 4 15px italic, #6B8F9C.
- **Error:** If image loading fails, replace pane content with a warning triangle (SVG, stroke #C75B3A) and message "Image unavailable — check file integrity" in Chivo Mono 12px, #C75B3A.

## Palette

- **#1A1D2B** — Primary background (body, panes, panels)
- **#E8E4DF** — Primary ink (all readable text on dark surfaces)
- **#C75B3A** — Accent warm (annotation markers, deny action, error states, destructive hover)
- **#6B8F9C** — Accent cool (approve action, overlay lines, secondary text, bounding boxes)
- **#3D4255** — Structural (dividers, panel headers, pane headers, structural borders)

Roles are non-negotiable. #C75B3A never appears as a background fill larger than a button. #6B8F9C never replaces #E8E4DF for primary reading text.

## Type

- **Display / Data:** Chivo Mono — used for all coordinates, timestamps, filenames, button labels, status text, and the product wordmark. Weights: 400 (body data), 700 (wordmark, emphasis).
- **Body / Prose:** Source Serif 4 — used for annotation note fields, empty-state copy, decision stamp text, and any descriptive sentence longer than five words. Weights: 400 (body), 700 (stamp).
- Minimum rendered size: 10px (coordinate labels only). Standard body: 13px. Stamp: 24px.
- Letter-spacing on buttons: 0.08em uppercase. No letter-spacing adjustments elsewhere.

## Layout

The viewport divides into three vertical zones:
1. **Chrome bar** (top, 48px): wordmark left-aligned, overlay toggle right-aligned. Background #3D4255.
2. **Main workspace** (flex-grow): two equal-width panes separated by 1px #3D4255 divider. Each pane contains a 32px header strip (#3D4255 bg, Chivo Mono 11px #6B8F9C for filename/timestamp) followed by the image area (object-fit contain, bg #1A1D2B). Below the right pane's image, the annotation panel docks (280px wide if horizontal split is too cramped; otherwise full-width beneath both panes with max-height 200px scrollable).
3. **Decision bar** (bottom, fixed, 56px): two buttons centered horizontally with 24px gap. Background #3D4255.

No sidebar navigation. No breadcrumb. No tabs. The entire viewport serves one comparison session.

## Motion

- **Entrance (page load):** Left pane translates from -100% X to 0; right pane translates from +100% X to 0. Duration 400ms, easing cubic-bezier(0.25, 0.46, 0.45, 0.94). Center divider reveals via clip-path inset(0 50% 0 50%) → inset(0 0 0 0) starting at 200ms, completing at 500ms total.
- **Ambient (overlay active):** SVG fracture lines cycle opacity 0.3 ↔ 0.6, duration 2s, infinite, ease-in-out. Only active when overlay toggle is on.
- **Interaction (annotation placement):** Radial ripple from click point — circle scales 0→48px radius, opacity 1→0, duration 600ms, stroke #C75B3A 1px. Simultaneously, left-pane bounding box fades in (opacity 0→1, 300ms delay 100ms).
- **Interaction (decision stamp):** Full-screen overlay appears. Stamp rectangle scales 1.4→1.0, rotation -8deg→-3deg, duration 200ms ease-out. Holds for 1.5s. Fades out over 300ms. During stamp, all other interactions are blocked.

## Constraints

- Deliver as a single self-contained HTML file. External resources limited to Google Fonts CDN for Chivo Mono and Source Serif 4.
- No JavaScript frameworks required (vanilla JS acceptable). Svelte or React permitted if compiled inline.
- No emoji characters anywhere in markup or generated content.
- No card components. Panels are separated by 1px solid #3D4255 borders.
- No box-shadow usage except the annotation-selection outer glow (implemented as box-shadow: 0 0 4px rgba(199,91,58,0.3)).
- No border-radius exceeding 2px on rectangular elements. Circles are exempt.
- No gradient fills anywhere.
- No dashboard widgets, statistics counters, progress bars, or marketing sections.
- Images can be placeholder colored rectangles with noise texture generated via canvas if real images unavailable.
- Annotation coordinates must reflect actual pixel positions within the image container bounding box.
- Decision stamp must include: decision word (APPROVED/DENIED), a mock claim ID (e.g., "CLM-2024-00847"), and today's date formatted YYYY-MM-DD.

## Acceptance criteria

- [ ] Page loads with entrance animation: panes slide in from opposite sides, divider reveals via clip-path, total under 600ms.
- [ ] Two panes display side by side with 1px #3D4255 divider between them.
- [ ] Clicking on the right pane places an annotation circle (8px, stroke #C75B3A) with coordinate label.
- [ ] Placing an annotation triggers a radial ripple animation (expands and fades over ~600ms).
- [ ] A corresponding bounding box appears on the left pane within 400ms of annotation placement.
- [ ] Annotation list panel shows all placed annotations with editable text notes.
- [ ] Clicking an annotation list item highlights that annotation (thicker stroke + glow) and updates left-pane highlight position.
- [ ] Overlay toggle activates/deactivates pulsing fracture lines on both panes (opacity cycles 0.3–0.6).
- [ ] Approve and Deny buttons are present, correctly colored (#6B8F9C and #C75B3A respectively), and trigger the stamp animation.
- [ ] Stamp animation scales down, rotates, holds 1.5s, then fades — blocking interaction during playback.
- [ ] Empty state displays when no image is loaded (icon + italic message).
- [ ] Error state displays when image fails to load (warning icon + red message).
- [ ] Typography uses only Chivo Mono for data/labels/buttons and Source Serif 4 for prose/stamp.
- [ ] Color palette matches exactly: #1A1D2B background, #E8E4DF ink, #C75B3A warm accent, #6B8F9C cool accent, #3D4255 structural.
- [ ] No emoji, no cards, no gradients, no border-radius > 2px on rectangles, no shadows except annotation glow.
- [ ] Product wordmark "Shatterpoint Analytics" visible in chrome bar.
- [ ] Single HTML file deliverable with no build step required.

## Type pairing
Chivo Mono + Source Serif 4
