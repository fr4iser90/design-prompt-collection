## Concept

A meditative vertical journey through Earth's troposphere rendered entirely via raymarched volumetric cloud strata. The piece treats atmospheric physics as the hero subject: Mie forward-scattering, Rayleigh blue-shift, and layered density fields create genuine aerial perspective. There is no marketing shell, no navigation, no product framing. The full viewport is the canvas; scroll is the only input; altitude is the only state. The emotional register is quiet awe — the stillness of high flight broken by the visceral moment of punching through a cloud bank.

The renderer is raw WebGL 2 with a single fullscreen fragment shader. No Three.js, no R3F, no library abstractions. Deferred volume compositing samples stacked 3D noise fields (FBM of Perlin/Worley) at discrete altitude slabs. Two-octave minimum noise ensures visible filament structure in cirrus and turbulent volume in cumulonimbus. Scattering uses a simplified Mie phase function (Henyey-Greenstein, g≈0.76) combined with Rayleigh optical depth approximation for the sky backdrop.

Three named cloud decks occupy distinct Y-slabs in world space. Cirrus occupies the highest band with extreme horizontal stretch (UV scale 8:1) and low density alpha. Altostrat forms a soft midground sheet. Cumulonimbus breaks vertically upward through the altostrat, with dark undersides approximated by integrating shadow rays toward the sun direction within the density march. Each deck's density blends into neighbors via smoothstep over a transition zone, preventing hard geometric cuts.

## Palette

| Role | Hex | Usage |
|------|-----|-------|
| Deep sky / background | `#1A1E2A` | Darkest sky at zenith, clears to this at scroll extremes |
| Cloud highlight / UI ink | `#B8C9D9` | All text, brightest cloud scatter peaks |
| Mid-atmosphere accent | `#5A7A9A` | Altostrat tint, secondary UI elements |
| Warm scatter (dynamic) | `~#E8C87A` | Mie halo at low altitudes, computed in shader |

No other colors enter the palette. Sky gradient interpolates between cool blues at altitude and warmer tones at depth. Cloud material is purely scattering-driven — no emissive, no PBR metalness, no texture maps.

## Type

- **Display**: Ogg Display Bold — used for the entrance title and brand mark. Elegant high-contrast serif with organic curves matching the atmospheric softness. Fallback: Cormorant Garamond Bold.
- **Mono**: Söhne Mono Regular — used for altitude readout and any numerical data. Clean monospaced grotesque providing scientific precision counterpoint to organic clouds. Fallback: JetBrains Mono.
- Title size: ~48px equivalent, letter-spacing 0.02em, white #FFFFFF.
- Brand mark: 14px equivalent, uppercase, letter-spacing 0.12em, #B8C9D9.
- Altitude readout: 13px equivalent, #B8C9D9 at 60% opacity.

## Layout

Full-viewport canvas (100vw × 100vh, no scrollbar overflow). UI overlays are absolutely positioned:
- Brand mark: top-left, 24px padding.
- Altitude readout: bottom-center, 32px from bottom edge.
- Entrance title: dead center, fades in on load, fades out on first scroll interaction or after 2.5 seconds.

No borders, no containers, no rounded panels, no drop shadows on UI. Text floats directly over the rendered scene with sufficient contrast maintained via subtle text-shadow (0 0 8px rgba(26,30,42,0.6)) if needed for legibility.

## Motion

1. **Entrance** (0–2.5s): Camera static at altitude 0 (top). Title "Cirrus Altitude Pan" fades in over 800ms with slight upward drift (translateY 12px → 0). Holds for 1s, then fades out over 700ms. Triggered by window.load event.

2. **Ambient drift** (continuous): All noise fields translate on X-axis at layer-specific velocities — cirrus 0.02 u/s, altostrat 0.008 u/s, cumulonimbus 0.003 u/s. Time uniform drives offset. This creates constant subtle parallax even without user input.

3. **Scroll glide** (primary interaction): Wheel/touch delta accumulates into target altitude [0,1]. Current altitude lerps toward target at factor 0.06/frame (~60fps). Exponential easing produces buttery deceleration. As altitude crosses deck boundaries (thresholds at 0.33 and 0.66), a density bloom multiplies near-field density by 1.4×, decaying over 300ms via exponential falloff.

4. **Scatter shift** (tied to altitude): As altitude increases (camera descends), the Mie scatter color interpolates from cool white-blue to warm gold. Simultaneously, overall scene brightness decreases slightly as denser clouds attenuate incoming light.

## Constraints

- Single HTML file. Zero external JS dependencies. Fonts loaded via `<link>` to Google Fonts.
- WebGL 2 required. No fallback to WebGL 1.
- Fragment shader: max 64 raymarch steps. Early termination when cumulative transmittance < 0.01. Resolution-adaptive: render at devicePixelRatio capped at 2.
- No particle systems, no sprite sheets, no billboarded quads pretending to be clouds. All volume is procedural noise sampled in-shader.
- No post-processing bloom pass (would violate performance budget). Scatter glow achieved within the primary march.
- No SaaS chrome: no header bar, no footer, no hamburger menu, no cookie banner, no newsletter signup.
- Canvas resizes on window resize event. Shader uniforms update accordingly.
- Touch support: map vertical touch-drag delta to scroll accumulation. Passive listener.
- Performance target: ≥30fps at 1280×720 on Intel UHD 620 or equivalent.
- Color accuracy: background must match #1A1E2A at zenith. No washed-out grey.

## Acceptance criteria

- [ ] File opens to show a blue-grey stratospheric scene with visible faint cirrus wisps — not blank, not black, not a solid color fill.
- [ ] Three visually distinct cloud layers are identifiable: cirrus (thin/stretched/wispy), altostrat (sheet-like/soft-edged), cumulonimbus (tall/dense/dark-bottomed).
- [ ] Mie scattering halo is clearly visible around sun position and visibly warms in color as scroll progresses downward.
- [ ] Noise drifts laterally at perceptibly different speeds per layer (cirrus fastest, cumulus slowest).
- [ ] Camera responds to scroll with smooth exponential easing — no snapping, no jitter, no staircase stepping.
- [ ] Density bloom fires when crossing deck boundaries — near-cloud opacity briefly intensifies then resolves.
- [ ] All UI text (brand, altitude, title) remains legible against every background state from scroll=0 to scroll=1.
- [ ] No console errors or shader compilation failures on Chrome 120+, Firefox 121+, Safari 17+.
- [ ] Sustained ≥30fps at 1280×720 on integrated GPU (verify via DevTools profiler).
- [ ] Zero external JS/CSS dependencies beyond font links. Single self-contained .html file.
