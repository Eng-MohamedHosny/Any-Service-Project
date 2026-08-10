# React Migration Plan

## Goal

Refactor the existing static Arabic RTL website from duplicated HTML, CSS, and JavaScript into a reusable React application using HTML, Tailwind CSS, and Sass while preserving the current visual result and behavior.

The existing implementation remains the visual reference until the React implementation passes the relevant comparison checkpoint.

## Decisions

- Use Vite as the build tool.
- Use React with JavaScript initially.
- Use React Router while preserving the current page URLs.
- Use Tailwind CSS for layout, responsive utilities, and component states.
- Use Sass for tokens, animations, complex visual effects, and third-party overrides.
- Preserve `lang="ar"` and `dir="rtl"`.
- Preserve existing query parameters during the visual migration.
- Keep the current simulated authentication, payment, contact submission, and chatbot behavior until a separate product/backend phase.
- Migrate gradually and verify each section before starting the next section.

## Current Reference Pages

- `index.html`: home page
- `services.html`: service categories and subcategories
- `service-profile.html`: dynamic service detail page
- `booking.html`: four-step booking wizard
- `contact.html`: contact form
- `login.html`: simulated login page

## Current Risks To Control

- `script.js` and `service-profile.js` are loaded more than once on some pages.
- Header, footer, modal, chatbot, and profile markup are duplicated.
- Service category data is duplicated between HTML and JavaScript.
- `style.css` and `services.css` contain overlapping global styles and inconsistent tokens.
- RTL carousel calculations use multiple incompatible strategies.
- Several behaviors use unsafe HTML string injection.
- Font loading differs between pages.
- Booking references `images/placeholder.png`, which is not currently present.
- There is no package manifest, build system, or visual regression test suite.

## Quality Gates

Every migration checkpoint must satisfy all applicable gates:

1. The development server loads without console errors.
2. The production build succeeds.
3. The desktop layout matches the existing reference.
4. The mobile layout matches the existing reference.
5. Arabic text wrapping and RTL direction match the existing reference.
6. Images, shadows, borders, spacing, and responsive breakpoints match.
7. Existing links and query parameters continue to work.
8. Interactive states do not fire twice.
9. No new accessibility regressions are introduced.
10. Unmigrated pages remain unchanged.

## Execution Order

### Phase 0: Baseline the Existing Site

- Serve the current static project over HTTP.
- Capture desktop, tablet, mobile, and small-mobile screenshots.
- Capture important interaction states for every page.
- Record the exact URLs and query parameters used for each state.
- Record viewport sizes, fonts, colors, breakpoints, animations, and visual exceptions.
- Store reference screenshots outside the application source tree or in a clearly named `visual-reference/` directory.

See `plans/01-visual-baseline.md`.

**Checkpoint:** reference screenshots and a behavior inventory exist before React UI work begins.

### Phase 1: Establish the React Foundation

- Add `package.json` and a lockfile.
- Install and configure Vite, React, React Router, Tailwind CSS, Sass, and test tooling.
- Create the `src/` structure.
- Configure the application entry point and routes.
- Add a production build and preview command.
- Make asset and font imports portable.
- Configure RTL document defaults.

See `plans/02-react-foundation.md`.

**Checkpoint:** the new app builds and renders an RTL shell with the correct fonts and base styles.

### Phase 2: Consolidate Tokens and Typography

- Inspect computed values from the current CSS instead of guessing replacements.
- Define shared brand, text, surface, border, shadow, radius, spacing, breakpoint, and motion tokens.
- Register the local Suisse font files correctly.
- Preserve existing page-specific values until visual parity is complete.
- Map tokens to Tailwind and Sass without creating a second competing system.

**Checkpoint:** a token verification view matches the current typography, controls, colors, and surfaces.

### Phase 3: Build Shared Components

- Extract `Header` and desktop navigation.
- Extract mobile navigation.
- Extract authentication controls and profile dropdown.
- Extract footer.
- Extract shared video/audio modals.
- Convert chatbot injection into a React component.
- Replace inline event handlers and unsafe `innerHTML` with React events and text rendering.

See `plans/03-shared-shell-and-data.md`.

**Checkpoint:** the shared shell matches on home, services, service profile, contact, and booking pages.

### Phase 4: Create the Central Service Catalog

- Create one service data source for categories, subcategories, images, descriptions, profile data, FAQs, and booking metadata.
- Add stable IDs/slugs while retaining display names in Arabic.
- Centralize asset references and fallback behavior.
- Keep compatibility helpers for existing query parameters.
- Remove duplicated service markup only after the React consumers are verified.

See `plans/03-shared-shell-and-data.md`.

**Checkpoint:** home, services, service profile, and booking display the same service information as the old implementation.

### Phase 5: Migrate the Home Page

Migrate and verify in this order:

1. Hero and navigation
2. Services carousel
3. Services grid
4. Why-us section and payment methods
5. Testimonials and testimonial controls
6. App download banner and footer

See `plans/04-page-migration-checkpoints.md`.

**Checkpoint:** every home section passes desktop/mobile screenshot and behavior comparison before the next section begins.

### Phase 6: Migrate the Services Page

Migrate and verify in this order:

1. Services hero and search
2. Main category grid
3. Subcategory view
4. Quick-services carousel
5. Benefits banner and shared footer

Use one carousel implementation instead of the current duplicated quick-services logic.

**Checkpoint:** category search, category navigation, subcategory navigation, empty states, and slider behavior match.

### Phase 7: Migrate the Service Profile Page

Migrate and verify:

- Breadcrumbs
- Hero carousel
- Service summary
- Included services
- Conditional pest section
- Reviews
- Before/after comparison
- FAQ accordion
- Floating table of contents and scroll spy
- Statistics
- Sticky booking bar
- Discount widget

Test a cleaning service, a pest-control service, and an unknown/fallback service.

**Checkpoint:** all dynamic service variants and fixed mobile widgets match the old page.

### Phase 8: Migrate the Booking Wizard

Migrate the page around a single explicit booking state model:

- Request details
- Cleaning-specific options
- Date and time
- Confirmation summary
- Upload previews
- Payment method selection
- Discount code
- Success modal

Load booking-only dependencies only on the booking route where possible.

**Checkpoint:** all four steps, validation, price changes, upload previews, payment tabs, discounts, and success state match.

### Phase 9: Migrate Contact and Login

Migrate contact in this order:

1. Contact hero/title
2. Form controls and character count
3. Attachment uploader
4. Contact information card
5. Submission animation and success state
6. Footer and shared modals

Migrate login in this order:

1. Background and card
2. Account-type toggle
3. Inputs and password visibility
4. Login redirect and local-storage compatibility

**Checkpoint:** contact and login screenshots, responsive behavior, and simulated interactions match.

### Phase 10: Regression, Accessibility, and Performance

- Add automated route smoke tests.
- Add visual screenshot comparisons for approved checkpoints.
- Test RTL sliders across supported browsers.
- Test keyboard navigation and focus states.
- Add reduced-motion behavior.
- Remove duplicate listeners and timers.
- Lazy-load route-specific and third-party code.
- Add image dimensions and optimize loading behavior.
- Audit bundle size and unused CSS.
- Fix XSS risks and validate URL-provided assets.
- Decide which prototype behaviors should become backend-backed features.

See `plans/05-visual-regression-performance.md`.

### Phase 11: Retire the Static Implementation

- Run an asset reference audit.
- Remove dead experiments such as `test.html` and `temp_calendar.html` only after confirming they are unused.
- Remove old scripts and styles only after their React replacements pass all checkpoints.
- Preserve redirects or compatibility entry points for legacy URLs when needed.
- Update `README.md` with setup, development, build, testing, and architecture instructions.

## Suggested React Structure

```text
src/
├── app/
│   ├── App.jsx
│   ├── router.jsx
│   └── providers/
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── footer/
│   ├── modal/
│   ├── chatbot/
│   ├── carousel/
│   ├── form/
│   └── ui/
├── data/
│   ├── services.js
│   ├── navigation.js
│   └── testimonials.js
├── pages/
│   ├── HomePage.jsx
│   ├── ServicesPage.jsx
│   ├── ServiceProfilePage.jsx
│   ├── BookingPage.jsx
│   ├── ContactPage.jsx
│   └── LoginPage.jsx
├── styles/
│   ├── app.scss
│   ├── tokens.scss
│   ├── animations.scss
│   └── vendor.scss
└── main.jsx
```

## Performance Rules

- Do not load every page's JavaScript on every route.
- Load chatbot behavior only where the chatbot is rendered.
- Load Flatpickr only for the booking route.
- Prefer direct imports over broad barrel imports.
- Avoid unnecessary `useMemo` and `useCallback`.
- Use `useDeferredValue` for expensive service searches if the catalog grows.
- Register global event listeners once and clean them up.
- Use functional state updates for sliders and wizard state.
- Add explicit image dimensions to reduce layout shift.
- Respect `prefers-reduced-motion`.
- Verify every optimization against the visual baseline.

## Deferred Product Work

Do not silently change these during the visual refactor:

- Local-storage authentication
- Simulated payment confirmation
- Hard-coded payment details
- Missing address-entry workflow
- Fake contact submission
- Local keyword chatbot
- Unimplemented navigation links
- Unimplemented filter button
- Custom cursor behavior

These require separate product and backend decisions after the UI migration.

## Required Verification Per Section

For every section migrated:

1. Compare the old and new desktop screenshots.
2. Compare the old and new mobile screenshots.
3. Compare initial and interactive states.
4. Check Arabic text wrapping and RTL alignment.
5. Check the browser console for errors.
6. Check that the section does not alter unmigrated sections.
7. Record any intentional difference before proceeding.
