# Subplan: Regression And Performance

## Objective

Prove visual parity, prevent regressions, and improve loading performance after the migration.

## Automated Regression Coverage

- Route smoke tests for all six main routes.
- Query-parameter tests for services, profiles, and booking.
- Mobile navigation test.
- Profile dropdown and logout test.
- Services search and category navigation test.
- FAQ accordion test.
- Booking step progression test.
- Discount calculation test.
- Contact submission state test.
- Login visibility and redirect test.

## Visual Regression Coverage

Store approved screenshots for:

- Desktop and mobile route defaults
- Open menus and dropdowns
- Service subcategory view
- Service-profile FAQ and discount states
- Booking steps 1 through 4
- Contact success state
- Login password-visible state

Use a small anti-aliasing tolerance only. Differences in geometry, fonts, colors, or behavior require investigation.

## Performance Tasks

- Measure initial JavaScript and CSS bundles.
- Lazy-load route-level page components.
- Load Flatpickr only on booking.
- Avoid globally loading unused icon libraries.
- Use static asset imports and stable image dimensions.
- Check for layout shift caused by fonts and images.
- Remove duplicate timers, observers, listeners, and third-party script loads.
- Use `useDeferredValue` only if service search becomes expensive.
- Respect reduced-motion preferences.
- Audit unused CSS after all pages are migrated.

## Accessibility Tasks

- Keyboard-test navigation, dropdowns, modals, accordions, sliders, and forms.
- Add accessible names to icon-only controls.
- Use buttons for interactive controls instead of clickable `div` elements.
- Add `aria-expanded` and `aria-controls` to expandable UI.
- Add live-region behavior for dynamic search, chatbot, and success messages.
- Validate image alt text.
- Ensure visible focus states.
- Ensure fixed widgets do not obstruct mobile content.

## Exit Criteria

- All approved routes pass visual comparisons.
- No duplicate behavior remains.
- Production build succeeds.
- Bundle and loading metrics are recorded.
- Accessibility smoke tests pass.
- Remaining intentional differences are documented.
