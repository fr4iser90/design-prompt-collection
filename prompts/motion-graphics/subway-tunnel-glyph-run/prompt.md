**Subway Glyph Run — Tunnel-Vision Typography Passage**

Build a single HTML file (inline CSS + SVG + rAF, no external JS frameworks) that renders a full-bleed hero kinetic sequence for fictional nightlife label **Tunnel Vision Records (TVR)**. The piece is a type-tunnel: oversized track names function as physical subway station signage receding into a perspective darkness. One readable depth plane must be visible in any still frame.

---

**Stage & Canvas**

Full-viewport black stage (`#0A0A0A`). A CSS `perspective` container establishes a 1200px vanishing distance. Inside it, a `preserve-3d` scene holds all sign-board elements. Perspective origin is dead-center both axes. Two thin white horizontal guide-lines (`#FFFFFF`, 1px) emerge from center and expand outward during the first beat, suggesting rail tracks converging at infinity.

---

**Typography**

Display face: **Clarendon Condensed Heavy** (load via Google Fonts or embed @font-face). All track-name words set in this face, uppercase, letter-spacing 0.04em, sized between 8vw and 18vw depending on depth layer. Body/label face: **Acta Grotesk Regular** for the small "TVR" logotype stamp and any secondary metadata (track number, duration). Never use Inter, Roboto, Arial, Helvetica, or system-ui.

---

**Sign-Board Construction**

Each track name sits on a rectangular board:
- Background: `#0A0A0A` (matte black)
- Border: 3px solid `#FFD600` (transit yellow)
- Underline accent: 4px bar of `#FF3D00` (warning red) beneath the text baseline, inset 8px from board edges
- Board has slight box-shadow simulating overhead fluorescent: `0 -2px 12px rgba(255,214,0,0.15)` only on top edge
- Boards are positioned in 3D space using `translateZ()` values ranging from -2000px (deep) to +200px (near camera)

---

**Beat Sequence (autoplay, ~2.5s to poster)**

1. **0.0s–0.4s**: Black screen. Single thin white horizontal line appears at vertical center, expanding width with ease-in acceleration from 0 to 80vw. This is the rail-perspective guide. Faint concentric ellipses begin forming at dead center (SVG circles, stroke `#FFFFFF` opacity 0.06, scaling outward).

2. **0.4s–0.9s**: First sign-board "DEEP CUT" rushes from translateZ(-1800px) toward Z=0. Scale overshoots to 1.4x then settles to 1.0x over 200ms (cubic-bezier bounce). Simultaneously, a second board flies past the left viewport edge at high speed — rotateY(-75deg), translateX(-60vw), motion-blur simulated via CSS filter blur(3px) horizontally. This board reads "NIGHT SIGNAL" but is half-clipped and blurred.

3. **0.9s–1.5s**: Camera pushes forward — all existing signs scale up slightly and drift off-screen edges (simulating train movement). New primary sign "RESONANCE" approaches from deep Z (-2200px → -100px) with progressive clarity. As it nears, it angles to rotateY(-4deg) and rotateX(1deg) for a slight architectural tilt. Vanishing-point rings intensify (opacity rises to 0.12). Scanline texture (repeating-linear-gradient, 2px stripe, opacity 0.04) overlays the deepest Z-plane layers.

4. **1.5s–2.5s**: Signs stabilize. Three track-title boards remain visible at different depths forming a readable corridor:
   - Foreground (Z=-100px): "RESONANCE" large, angled -4deg, fully sharp
   - Mid-ground (Z=-600px): "DEEP CUT" smaller, centered, slight blur(0.5px)
   - Background (Z=-1400px): "NIGHT SIGNAL" smallest, most blurred, partially obscured by scanline overlay
   
   At 2.2s, the TVR logotype stamps onto center-bottom: scale 1.8→1.0 with 80ms snap, Acta Grotesk Regular, color `#FFD600`. Poster hold begins at 2.5s.

---

**Poster Frame @ ~1.5s**

Center frame: large Clarendon Condensed Heavy word "RESONANCE" on a rectangular sign-board angled at -4deg perspective, lit as if by overhead fluorescent (top-edge yellow glow). Yellow border on sign, red underline accent beneath text. Two previous track names visible as smaller blurred rectangles flanking left and right edges at extreme Y-rotation angle. Vanishing point dead center behind the main word with faint concentric rings. Matte black background throughout. No purple, no neon glow, no cyberpunk aesthetic.

---

**Interaction**

Click anywhere: current focal sign rushes forward past camera (scale 3x, opacity→0, 300ms), next track name in the list rushes from depth (translateZ -2000→-100, 500ms with ease-out). Track list cycles: RESONANCE → NIGHT SIGNAL → DEEP CUT → LOOP FOREVER → STATIC BLOOM → back to start. Each click re-stamps the TVR logo briefly.

---

**Reduced Motion**

Respect `prefers-reduced-motion: reduce`: skip all animation, display the final poster state immediately (three signs at rest, TVR logo visible, no scanlines pulsing).

---

**Hard Constraints**

- Single HTML file, no external dependencies except Google Fonts CDN for Clarendon Condensed and Acta Grotesk
- No canvas2d, no WebGL, no Three.js — pure CSS 3D transforms + SVG + requestAnimationFrame
- No particle systems, no purple gradients, no glassmorphism, no neon glow effects
- Color palette strictly limited to #0A0A0A, #FFD600, #FF3D00, #FFFFFF
- No navigation bars, no CTA buttons, no feature cards, no landing-page chrome
- Type must never fall back to Inter, Roboto, Arial, Helvetica, or system-ui
- Autoplay reaches poster state within 2.5s without user interaction
- Still-frame readable at 1200×630 (shots pipeline dimensions)
