## Concept
Tier Press is a pricing page configurator for a product called Weightsome that eliminates the conventional three-column card layout entirely. Instead, subscription tiers are differentiated through variable font weight progression — upgrading a plan literally makes every feature label heavier, denser, more substantial. Typography is the performer: hierarchy is felt through stroke thickness, not communicated through icons, colors, or badges. The tool surface occupies the full viewport with no marketing content above it.

The design philosophy borrows from physical press mechanics — heavier weight = more pressure applied = higher value. The user experiences the upgrade path as a tactile thickening of information, as if turning up the pressure of a letterpress until the type bites deep into the page.

## Primary Task
Configure a subscription tier by selecting Basic, Pro, or Enterprise, then toggling individual features on or off. The selected tier globally sets the font-weight of all feature labels. The user reads, compares, and selects through typographic density alone.

## States
- **Default**: Pro tier pre-selected. All feature labels render at weight 500. Toggle switches are on for standard features, off for premium features. Price displays $29/mo.
- **Selection (tier switch)**: Clicking a tier button triggers a synchronized weight transition. Previous tier lightens first (100ms lead), new tier darkens after. Duration 300ms per label, staggered 40ms top-to-bottom within the active tier.
- **Empty (all features off)**: When every toggle in a tier is disabled, a status line appears: "No features selected" set in IBM Plex Sans weight 100 italic, #9E9E9E. Tier heading dims to 50% opacity.
- **Error (locked feature)**: Premium features cannot activate on Basic tier. Inline message "Available on Pro+" fades in beneath the toggle for 2 seconds, then fades out. Toggle visually rejects with a 3px horizontal shake (CSS keyframe, 200ms).
- **Loading (fonts)**: While variable fonts load, display the Weightsome wordmark pulsing between weight 200–700 at 0.8s interval as a skeleton indicator.

## Palette
- **#FDFCFB** — Background (warm near-white, reduces glare vs pure white)
- **#1C1C1C** — Primary ink (all readable text, high contrast ratio 16.5:1 against background)
- **#3D5AFE** — Accent (electric blue, reserved exclusively for: active tier underline, toggle track ON state, premium feature dot markers)
- **#9E9E9E** — Muted (inactive text, secondary values, hairline separators, disabled states)

No other colors permitted. No gradients. No opacity variations on accent color — it is either present or absent.

## Type
- **Display font**: Fraunces (variable, weights 100–900). Used for: Weightsome wordmark (18px, weight 700), tier names (48px desktop / 32px mobile), price figures (32px with tabular-nums feature).
- **Body font**: IBM Plex Sans (variable, weights 100–700). Used for: feature labels (16px desktop / 14px mobile), feature values (16px, weight 300), status messages (14px).
- Both fonts loaded via Google Fonts CDN with `&display=swap`. Applied via font-variation-settings: 'wght' N for programmatic weight control. Fallback stack: Georgia for display, Helvetica Neue for body — but these should never render if fonts load successfully.

## Layout
- Single column, max-width 640px, margin: 0 auto.
- Vertical padding: 48px top (wordmark zone), 32px between sections.
- Horizontal padding: 24px desktop, 16px mobile (<480px).
- Tier sections separated by 1px solid rgba(158,158,158,0.3) hairline rules spanning full column width.
- Within each tier: tier name (left-aligned), then feature rows stacked with 12px vertical gap between each row.
- Each feature row: flex container, justify-content space-between, align-items baseline. Label left, value right.
- Toggle switch positioned absolutely to the far right of each feature row, vertically centered.
- Price block sits below the last feature row in each tier section, with 24px top margin.
- Tier selector buttons sit in a horizontal flex row at the top of the content area, 16px gap between buttons, left-aligned.

## Motion
All motion uses CSS transitions or requestAnimationFrame. No external animation libraries.

1. **Entrance stagger**: On mount, feature rows start at opacity 0, translateY(8px), font-weight 100. Each row transitions to opacity 1, translateY(0), and its assigned tier weight over 400ms with cubic-bezier(0.34, 1.56, 0.64, 1). Stagger increment: 60ms per row, sequential top-to-bottom across all tiers.

2. **Hover breathing**: On mouseenter of a feature row, apply a CSS animation that oscillates font-variation-settings 'wght' between (current - 20) and (current + 20) over an 833ms cycle (1.2Hz), infinite alternate. After 80ms, apply the same animation to all siblings within the same tier parent, creating a visible propagation wave. On mouseleave, stop animation and snap back to current weight over 200ms ease-out.

3. **Toggle weight snap**: When a feature is toggled ON: font-variation-settings 'wght' transitions from 100 to target weight over 250ms linear timing. At completion, apply a 150ms transform: scale(1.02) → scale(1) bounce. When toggled OFF: weight transitions from target to 100 over 250ms linear, simultaneously translateY(-4px) → translateY(0) over 300ms ease-out, creating a "losing mass" float effect.

4. **Tier switch cascade**: On tier selection change, all feature labels transition weight over 300ms. Apply a 40ms stagger delay per row within the newly active tier. The previously active tier transitions simultaneously without stagger for immediate visual response.

## Constraints
- No card components whatsoever — no border-radius, no box-shadow, no elevated surfaces.
- No icons, no SVGs, no emoji, no illustration assets.
- No marketing hero, no testimonial section, no FAQ accordion above or below the configurator.
- No purple gradients, no glass-morphism, no neon glow effects.
- Color #3D5AFE must not appear on more than 3 element types (underline, toggle track, premium dots).
- All text must meet WCAG AA contrast (4.5:1 minimum) against #FDFCFB background. #9E9E9E on #FDFCFB is 2.8:1 — acceptable only for decorative/disabled states, never for primary readable content.
- Font-size minimum 12px for any text element.
- Interactive targets minimum 44×44px touch area on mobile (toggle switches expand hit area with padding).
- Single HTML file deliverable. React via CDN acceptable. No build step required.
- Must function without JavaScript for initial render (content visible, interactions require JS).

## Acceptance criteria
- [ ] Loading the page shows no card-shaped containers, no border-radius on any wrapper element, no box-shadow property anywhere in computed styles.
- [ ] Selecting a different tier causes ALL feature labels to visibly change stroke thickness within 500ms.
- [ ] Feature labels use font-variation-settings (not font-weight shorthand alone) for smooth interpolation — verify via DevTools that intermediate weights render during transitions.
- [ ] Hovering a feature row causes visible weight oscillation on that row AND sibling rows within 100ms.
- [ ] Toggling a feature produces an observable weight animation (not an instant jump) lasting ≥200ms.
- [ ] Premium features on Basic tier cannot be activated; inline error message appears and disappears within 2–3 seconds.
- [ ] Empty state triggers when all features in a tier are toggled off — status text appears with correct styling (weight 100, italic, muted color).
- [ ] No purple/violet hues, no gradient backgrounds, no emoji characters, no pill-shaped buttons exist in the DOM.
- [ ] Fraunces and IBM Plex Sans both load successfully — document.fonts.check() returns true for both.
- [ ] Viewport at 375px width shows no horizontal overflow, tier names at ≤32px, all touch targets ≥44px effective area.
- [ ] Keyboard navigation works: Tab cycles through tier buttons and toggles, Enter/Space activates them, focus ring is visible (2px #3D5AFE outline).
- [ ] The Weightsome wordmark appears exactly once, top-left, above the configurator content.

## Type pairing
Fraunces (display tier names) + IBM Plex Sans (feature descriptions)
