Build a single-page pricing configurator called **Weightsome** — a product whose entire visual language is variable font weight. The page renders one primary task: selecting and configuring a subscription tier through typography alone.

## Product Wordmark
Top-left corner: "Weightsome" set in Fraunces variable font at weight 700, letter-spacing -0.02em, size 18px. This is the only chrome element above the tool surface. No navigation bar, no hero section, no marketing copy above the configurator.

## Layout Architecture
Single vertical column, max-width 640px, centered. Three tier sections stacked vertically: **Basic**, **Pro**, **Enterprise**. Each tier is a flat panel separated by a 1px hairline rule (#9E9E9E at 30% opacity). No cards, no rounded containers, no shadows, no gradient fills. Tier names are rendered large (48px display size) in Fraunces variable font. The tier name itself carries the weight identity: Basic renders at weight 200 (Thin), Pro at weight 500 (Medium), Enterprise at weight 900 (Black).

Each tier section contains 4–6 feature rows. Every feature row consists of:
- Left: the feature label in IBM Plex Sans variable font (body size 16px)
- Right: the included value/limit in IBM Plex Sans at weight 300, color #9E9E9E
- Below: a toggle switch (minimal, 32×18px, track color #9E9E9E off / #3D5AFE on, thumb white)

The critical mechanic: each feature's font-weight is dynamically bound to the currently selected tier. When Basic is active, all visible feature labels render at weight 200. Switching to Pro bumps them to weight 500. Enterprise pushes them to weight 900. The weight change IS the visual feedback for upgrading — there are no checkmarks, no green ticks, no badge icons.

## Tier Selection Mechanism
At the top of the configurator (below wordmark, above tier panels), render three tier selector buttons horizontally. Each button shows only the tier name in its corresponding weight (Basic=200, Pro=500, Enterprise=900). Active tier button gets an underline in #3D5AFE, 2px solid. Inactive buttons are #9E9E9E text. Clicking a tier button updates the global state and triggers weight transitions across all feature labels simultaneously.

## Feature Toggle Behavior
Users can toggle individual features on/off within any tier. Toggled-off features dim to opacity 0.35 and their weight drops to 100 (Hairline). Toggled-on features return to the tier's base weight. Premium-only features (marked with a subtle dot indicator in #3D5AFE next to the label) are locked when viewing Basic tier — attempting to toggle shows a brief inline message "Available on Pro+" that fades after 2 seconds.

## Price Display
Below each tier's feature list, show the monthly price in Fraunces at 32px, tabular figures enabled. The price digits animate with a weight transition matching the tier weight when that tier is selected. A small "/mo" suffix in IBM Plex Sans weight 300, color #9E9E9E.

## Color Roles
- Background: #FDFCFB (warm near-white)
- Primary ink: #1C1C1C (near-black, used for all text at full opacity)
- Accent: #3D5AFE (electric blue — underlines, toggles, premium indicators only)
- Muted: #9E9E9E (inactive states, secondary values, hairlines)

## Typography Stack
Load Fraunces variable font from Google Fonts (weights 100–900). Load IBM Plex Sans variable font from Google Fonts (weights 100–700). Both must use font-variation-settings for smooth weight interpolation. Never fall back to system fonts — if variable fonts fail to load, show a brief loading state with the wordmark pulsing weight between 200–700 at 0.8s intervals.

## Motion Specifications
1. **Entrance**: On page load, feature rows appear staggered at 60ms intervals top-to-bottom. Each row starts at font-weight 100 and interpolates to its assigned weight over 400ms using cubic-bezier(0.34, 1.56, 0.64, 1) — a spring overshoot that makes the type feel like it physically settles into density.
2. **Hover breathing**: When a user hovers over any feature row, that row's font-weight oscillates ±20 units around its current value at 1.2Hz frequency. After 80ms delay, sibling features in the same tier begin the same oscillation, creating a visible wave of thickening/thinning across the tier group.
3. **Toggle snap**: When toggling a feature on, its weight animates from 100 to target over 250ms linear, ending with a subtle scale(1.02) → scale(1) bounce on the label. Toggling off animates weight down to 100 over 250ms while translating Y by -4px then settling back, suggesting the label loses visual mass and floats slightly.

## States
- **Default**: Page loads with Pro tier pre-selected, all features at weight 500, all toggled on except premium-only features which are available but untoggled.
- **Selection**: Clicking a different tier smoothly transitions all weights. The previous tier's features lighten before the new tier's darken — a 100ms stagger prevents simultaneous flash.
- **Empty**: If a user toggles ALL features off in a tier, show a single line below: "No features selected" in IBM Plex Sans weight 100, italic, color #9E9E9E. The tier name remains visible but dims to opacity 0.5.
- **Error/Locked**: Attempting to enable premium features on Basic shows inline text feedback. No modal, no alert — just a 2-second fade-in/fade-out message beneath the locked toggle.

## Hard Constraints
- Zero card components. Zero border-radius on containers. Zero box-shadow anywhere.
- Zero emoji, zero icon fonts, zero SVG illustrations.
- Zero marketing hero, zero CTA banner above the tool.
- The only blue (#3D5AFE) usage: active tier underline, toggle tracks when on, premium dot indicators.
- All motion must be driven by CSS transitions or requestAnimationFrame — no GSAP dependency required.
- Font files must be loaded via @font-face with woff2 format, font-display: swap.
- Responsive: below 480px viewport, reduce tier name display size to 32px and body to 14px. Column padding reduces to 16px horizontal.
- Accessibility: all interactive elements have aria-labels. Weight changes must not rely solely on color — the weight difference itself communicates state. Focus states use a 2px #3D5AFE outline offset 2px.

## Deliverable
Single HTML file with embedded React (via CDN), inline styles or CSS-in-JS, and Google Fonts links. Fully functional pricing configurator with working tier switching and feature toggles. The variable font weight interpolation must be visibly smooth — test with a slow-motion screen recording to confirm the intermediate weights render correctly.
