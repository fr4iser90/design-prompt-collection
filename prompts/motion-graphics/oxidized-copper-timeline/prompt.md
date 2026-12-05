Create a single HTML file implementing a 10-second looping broadcast timeline sequence titled "Patina Timeline" for the fictional brand Verdigris Atelier. The piece visualizes four-stage copper oxidation on a 16:9 dark field (#1A1F1B) and must read as both a live motion sequence and a compelling still poster at the 1.5s mark.

STAGE AND LAYOUT: Full viewport 16:9 canvas, background solid #1A1F1B. A horizontal copper bar (approximately 60% viewport width, 8–10vh height) sits centered vertically, acting as the hero material element. Below it, a lower-third data strip carries monospaced chemical/chronological labels. At the bottom-center or bottom-right, the wordmark "VERDIGRIS ATELIER" appears only during the final hold phase.

MATERIAL BAR BEHAVIOR: The copper bar is rendered via CSS gradients or inline SVG rect with gradient fills that transition through four chemically accurate color states: Stage 1 (0–2s) — fresh polished copper, warm golden-bronze #D4A853 with a bright specular highlight band; Stage 2 (2–4.5s) — tarnish creeping inward from both ends, deepening to dark oxide brown #6B4E2E while the center retains warmth; Stage 3 (4.5–7s) — verdigris patches bloom outward from scattered micro-spots using an SVG feTurbulence filter applied as an animated mask, shifting exposed areas toward celadon green #4CAF7A; Stage 4 (7–10s) — uniform full verdigris #4CAF7A holds steady as the poster-still state, with subtle grain overlay unifying the frame.

ENTRANCE MOTION: At t=0, the bar translates from off-screen left (translateX(-110%)) to center over 600ms with cubic-bezier(0.22, 1, 0.36, 1). Simultaneously, a specular highlight — a narrow bright band of near-white #FFF8E8 at 40% opacity — sweeps along the bar's length from left to right using an animated linear-gradient position shift, completing by 1.2s.

LOWER-THIRD LABELS: Each stage introduces a data label beneath the bar in Söhne Mono (fallback: 'Courier New', monospace), uppercase, letter-spacing 0.08em, size ~1.4vw. Labels appear via clip-path: inset(0 100% 0 0) transitioning to inset(0 0 0 0) over 300ms with ease-out — a hard left-edge wipe. Label content per stage:
• 0.0s: "RAW COPPER · Cu"
• 2.0s: "YEAR 12 · Cu₂O" with a small counter ticking from 0→12
• 4.5s: "YEAR 40 · ATTEMACKITE · (Cu,OH)₂Cl₃"
• 7.0s: no new label — instead the existing data fades to 60% opacity to yield visual hierarchy to the wordmark.

WORDMARK ENTRANCE: At 7.5s, "VERDIGRIS ATELIER" fades in below the lower-third in Ogg Semibold Italic (fallback: 'Georgia', serif italic), size ~2.2vw, color #E8E0D0, opacity animating 0→1 over 800ms. It holds until loop reset.

GRAIN OVERLAY: A subtle film-grain texture (CSS pseudo-element with a repeating tiny noise PNG or SVG feTurbulence fractalNoise at low frequency, opacity ~4%) covers the entire frame throughout all stages, adding tactile unity.

LOOP MECHANICS: After reaching 10s, the sequence resets — bar fades out over 400ms, then re-enters at t=0. Use requestAnimationFrame or CSS animation iteration-count infinite. Total cycle: exactly 10 seconds.

POSTER FRAME @ 1.5s: Mid-entrance — the bar is nearly centered, still predominantly warm #D4A853, with the specular sweep passing through its midpoint creating a bright vertical streak. The "RAW COPPER · Cu" label has completed its wipe-in. Background is clean #1A1F1B. This frame must be visually striking as a static 1200×630 capture.

REDUCED-MOTION: If prefers-reduced-motion is active, skip all transitions; render the Stage 4 full-verdigris hold state immediately with wordmark visible and grain present — a static poster.

HARD CONSTRAINTS: No external JS frameworks. No Inter, Roboto, Arial, or system-ui fonts. No purple glow effects. No particle systems. No landing-page navigation or CTA buttons. Colors restricted to the five-value palette: #1A1F1B (background), #D4A853 (raw copper), #6B4E2E (tarnish), #4CAF7A (verdigris), #E8E0D0 (wordmark/light text). The specular highlight may use a tinted white derived from these tones. All animations must be CSS-driven or rAF-based within the single HTML file. Fonts loaded via Google Fonts CDN where available; provide named fallbacks.
