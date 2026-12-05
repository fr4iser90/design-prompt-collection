## Concept

A broadcast-grade timeline sequence that compresses decades of copper weathering into ten seconds of structured motion. The hero element is a physical copper bar — honest, material, weighty — that progresses through four chemically grounded oxidation stages. Each stage pairs a color-accurate material transformation with precise monospaced scientific labeling, evoking the authority of a metallurgical reference chart translated into motion design. The fictional brand "Verdigris Atelier" anchors the sequence as a studio identity piece for architectural metalwork contexts.

## Beat sheet

| Time | Action | Material State | Label |
|------|--------|---------------|-------|
| 0.0–0.6s | Bar enters from left (translateX -110% → 0%, cubic-bezier ease-out). Specular highlight band begins sweep left→right. | Fresh polished copper #D4A853, high reflectivity. | — |
| 0.6–2.0s | Bar settles center. Specular sweep completes across full length. | Warm bronze sheen, micro-scratches suggested by grain. | "RAW COPPER · Cu" wipes in from left edge (clip-path). |
| 2.0–4.5s | Tarnish gradient creeps inward from both bar ends. Color deepens to #6B4E2E at extremities, center retains warmth. Counter ticks 0→12 beneath label. | Partial tarnish — dual-tone bar (dark ends, warm core). | "YEAR 12 · Cu₂O" replaces previous label via wipe. Counter animates. |
| 4.5–7.0s | Verdigris micro-spots appear (SVG feTurbulence mask reveals #4CAF7A patches growing outward from random origins). Coverage increases from 20%→80%. | Speckled green over remaining bronze — transitional mottled surface. | "YEAR 40 · ATTEMACKITE · (Cu,OH)₂Cl₃" snaps in via wipe. |
| 7.0–7.5s | Transition hold — bar fully verdigris, uniform #4CAF7A. Data label dims to 60% opacity. | Full uniform patina, matte finish suggested by reduced gradient contrast. | Dimming. |
| 7.5–9.6s | Wordmark "VERDIGRIS ATELIER" fades in below in Ogg Semibold Italic, #E8E0D0. Grain overlay persists. | Static verdigris hold — reads as poster. | Wordmark visible, data subordinate. |
| 9.6–10.0s | Bar fades out (opacity 1→0, 400ms). Frame clears to background. Wordmark fades simultaneously. | — | — |
| 10.0s | Loop restarts at 0.0s. | — | — |

## Poster frame

At approximately 1.5 seconds: the copper bar is nearly centered horizontally, occupying ~60% of viewport width. Its surface is predominantly warm #D4A853 with a bright specular streak (~15% of bar width) traversing the midpoint vertically — a column of near-white luminance suggesting light catching polished metal. The "RAW COPPER · Cu" label sits below the bar in Söhne Mono, fully revealed after its clip-path wipe. Background is clean, unmarked #1A1F1B. A faint grain texture unifies the dark field. Composition is balanced, asymmetric (specular slightly left-of-center), and reads instantly as a material-focused broadcast graphic.

## Palette

- **#1A1F1B** — Deep charcoal-green background. Field color for all frames.
- **#D4A853** — Raw polished copper. Primary material color, Stages 1–2 core.
- **#6B4E2E** — Dark copper oxide / tarnish. Extremity darkening in Stage 2.
- **#4CAF7A** — Celadon verdigris / attemackite. Final patina color, Stage 3–4.
- **#E8E0D0** — Warm off-white. Wordmark and secondary text only.

Specular highlight uses a tinted white (#FFF8E8 at 30–40% opacity) derived from the warm palette temperature.

## Type

- **Display / Wordmark**: Ogg Semibold Italic — organic, calligraphic tension. Fallback: Georgia, serif (italic). Used exclusively for "VERDIGRIS ATELIER" at ~2.2vw.
- **Data / Labels**: Söhne Mono — clinical precision contrasting the organic wordmark. Fallback: 'Courier New', monospace. Uppercase, letter-spacing 0.08em, size ~1.4vw. Used for all chemical formulas and year counters.

## Frame

16:9 aspect ratio. Viewport-filling. No borders, no UI chrome, no navigation elements. The copper bar occupies the vertical center third. Lower-third labels sit in the lower quarter. Wordmark anchors the bottom fifth. Generous negative space above the bar reinforces broadcast composition.

## Motion

1. **Entrance slide** (0–0.6s): translateX(-110%) → translateX(0%), timing cubic-bezier(0.22, 1, 0.36, 1). Purposeful arrival — the material enters with physical weight.
2. **Specular sweep** (0–1.2s): Animated linear-gradient background-position shift creating a traveling highlight band. Subtle, not flashy — simulates directional lighting on curved metal.
3. **Gradient oxidation shifts** (2–7s): Multi-stop linear-gradient transitions on the bar fill, interpolating between stage colors. Ends darken first (Stage 2), then turbulence-masked spots expand (Stage 3).
4. **Clip-path label wipe** (at each beat): inset(0 100% 0 0) → inset(0 0% 0 0), 300ms ease-out. Hard editorial entrance — no fade, no bounce.
5. **Wordmark fade** (7.5–8.3s): opacity 0→1, 800ms ease-in-out. Gentle arrival as the sequence resolves.
6. **Grain overlay**: Persistent throughout. SVG feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3", rendered at opacity 4% via mix-blend-mode overlay. Provides tactile unity without distraction.

## Constraints

- Single self-contained HTML file. Inline CSS and/or SVG. No external JS libraries.
- requestAnimationFrame or CSS @keyframes with animation-iteration-count: infinite for the 10s loop.
- No Inter, Roboto, Arial, system-ui, or any generic sans-serif as primary typeface.
- No purple, violet, or neon-glow effects of any kind.
- No particle systems, confetti, or decorative noise beyond the unified grain layer.
- No navigation bars, CTA buttons, feature cards, or landing-page patterns.
- Color palette strictly limited to the five named hex values plus one derived specular tint.
- prefers-reduced-motion: render Stage 4 hold state statically with wordmark and grain visible.
- All sub/superscript chemical notation (Cu₂O, etc.) rendered via Unicode subscript characters or styled <sub> elements — never images.
- Fonts via Google Fonts CDN or named system fallbacks. No font files embedded as base64.

## Acceptance criteria

- [ ] File opens in browser and autoplays a continuous 10-second loop with no user interaction required.
- [ ] At t=1.5s, a screenshot shows: centered copper bar in warm #D4A853, visible specular streak, "RAW COPPER · Cu" label fully revealed, clean #1A1F1B background.
- [ ] Four distinct material color states are visible during the loop: #D4A853 → #6B4E2E intrusion → #4CAF7A spotting → full #4CAF7A.
- [ ] Chemical labels use monospaced type, uppercase, and enter via clip-path wipe (not fade, not slide).
- [ ] "VERDIGRIS ATELIER" wordmark appears in italic serif style between 7.5–8.5s in #E8E0D0.
- [ ] A grain/noise overlay is visible on close inspection across the full frame.
- [ ] With prefers-reduced-motion enabled, the page displays a static verdigris-colored bar with wordmark — no movement.
- [ ] No banned fonts (Inter, Roboto, Arial, system-ui) appear anywhere in computed styles.
- [ ] No purple/violet hues exist in any rendered pixel.
- [ ] The sequence loops seamlessly — the reset at 10s does not produce a visible flash or layout jump.
- [ ] All content renders within a 16:9 viewport without overflow or scrollbar.
