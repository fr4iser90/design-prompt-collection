Build a single self-contained HTML file (inline CSS + JS, no external frameworks or libraries) implementing a full-bleed hero kinetic type-tunnel for a fictional type foundry called **Stratum**.

## Viewport & Stage

The page is 100vw × 100vh, overflow hidden, background #0D0D0F. A single CSS `perspective` container sits at the root with `perspective: 1200px` and `perspective-origin: 50% 50%`. All typographic elements live inside a `transform-style: preserve-3d` stage div so that translateZ values produce genuine foreshortening.

## Typography

Load two fonts via Google Fonts or @font-face:
- **Ogg Bold Italic** — used for all large display words. Weight 700, italic. Fallback: Georgia Bold Italic.
- **Söhne Mono** (or fallback `"SF Mono", "Fira Code", monospace`) — weight 300, used only for small metadata labels (word annotations like "01 — FORM") positioned beside each glyph plane.

Font sizes are NOT uniform. They are set per-plane to simulate architectural scale: the nearest plane renders at ~18vw cap-height, mid-ground at ~9vw, far plane at ~4vw. This is NOT achieved by scaling down with transform — it is explicit font-size differences combined with translateZ offsets so the browser's perspective math compounds correctly.

## Word Planes

Create 6 text planes, each an absolutely-positioned `<div>` containing a single word in Ogg Bold Italic plus a tiny Söhne Mono label. Words and their initial Z positions:
1. "STRATUM" — Z = -200px (enters first)
2. "FORM" — Z = 0px (foreground anchor)
3. "FUNCTION" — Z = -600px
4. "SPACE" — Z = -1400px
5. "KERNING" — Z = -900px
6. "WEIGHT" — Z = -1100px

Each plane has `filter: blur(Npx)` where N scales linearly with distance: blur = Math.abs(Z) / 200, clamped to max 8px. Color is #F5F0E8 (warm off-white). The word "FORM" additionally carries a lime (#C8FF4D) pseudo-element overlay on its terminal strokes — implement this as a duplicate of the text node clipped to show only the serif terminals via a thin outline-offset trick or clip-path approximation.

## Animation Sequence (autoplay, ~2s then hold)

**Phase 1 (0.0s – 0.6s):** "STRATUM" flies toward camera from Z=-2000px. As it reaches Z=-200px it splits: each letter separates horizontally (letter-spacing expands from 0 to 0.4em over 300ms), then each letter rotates rotateX(90deg) to become a horizontal slab — ceiling pieces rotate up, floor pieces rotate down. Use individual `<span>` wrappers per letter. Easing: cubic-bezier(0.16, 1, 0.3, 1).

**Phase 2 (0.4s – 1.2s):** Remaining word-planes enter from Z=-2000px with staggered 120ms delays. Each decelerates to its target Z using the same easing. Background transitions from #0D0D0F to #1A1714 (very dark warm gray) via a full-viewport overlay div that fades opacity 0→1 over 800ms starting at 400ms.

**Phase 3 (1.2s – 1.8s):** Corridor "widens." Animate `perspective-origin` from `50% 50%` to `48% 50%` over 600ms, creating a subtle lateral shift. Simultaneously, "KERNING" and "WEIGHT" rotate around Y-axis from rotateY(-15deg) to rotateY(0deg) to face camera head-on. They also translate vertically: KERNING moves to top-third of viewport (translateY(-25vh)), WEIGHT to bottom-third (translateY(25vh)) — acting as architectural lintels framing the scene.

**Phase 4 (1.8s – 2.2s):** All planes collapse toward viewer. Every plane animates translateZ toward Z=+100px (past camera) while simultaneously converging translateX/translateY toward center. At 2.2s, they fade out (opacity → 0 over 200ms) and the final lockup fades in: the word "STRATUM" reassembled at center-screen in Ogg Bold Italic at ~12vw, with a thin #C8FF4D horizontal rule beneath it and "TYPE FOUNDRY" in Söhne Mono below. This is the **poster frame** — hold indefinitely.

## Ambient Motion (post-hold)

After the sequence holds, a continuous rAF loop applies a gentle Z-drift: the entire stage translates along Z at 12px per second (using modular arithmetic so it loops seamlessly every ~167 seconds across a 2000px range). This creates a slow breathing parallax among any remaining visible depth elements. Additionally, mouse X position (mapped from 0–1 across viewport width) adjusts `perspective-origin` X from 42% to 58%, giving ±8 degrees of lateral peek. Mouse Y does nothing. On touch devices, use device orientation gamma if available, otherwise ignore.

## Reduced Motion

If `prefers-reduced-motion: reduce` is active, skip all animations. Immediately render the poster-frame lockup (centered STRATUM + rule + TYPE FOUNDRY) as a static composition. No ambient drift. No mouse interaction.

## Hard Constraints

- Single HTML file. No external JS. No npm packages. No Three.js, no GSAP, no canvas.
- All motion via CSS transitions/animations + requestAnimationFrame for the ambient Z-drift and mouse tracking.
- No navigation bars, no CTA buttons, no feature cards, no scroll-jacking.
- No purple gradients, no glow effects, no particle systems, no emoji.
- Fonts must degrade gracefully — if Ogg fails to load, the layout must not break (use size-adjust in @font-face if possible).
- The still frame at 1.5s must read clearly as a composed shot with three distinct depth layers visible.
- Total DOM element count under 120.
- Viewport: works at 1200×630 (poster capture size) and scales to any aspect ratio ≥ 16:9.
