# Subplan: Visual Baseline

## Objective

Create an objective reference for the current static site before migrating any UI.

## Scope

Pages:

- `index.html`
- `services.html`
- `service-profile.html`
- `booking.html`
- `contact.html`
- `login.html`

## Tasks

- Serve the project over HTTP instead of opening files directly.
- Capture screenshots at 1440x900, 1024x768, 390x844, and 360x800.
- Capture service-profile screenshots for cleaning, pest-control, and fallback services.
- Capture booking screenshots for each step.
- Capture mobile menu, profile dropdown, FAQ, discount widget, modal, upload, and success states.
- Record exact test URLs and query strings.
- Record console errors and duplicate behavior before migration.

## Deliverables

```text
visual-reference/
├── routes.md
├── states.md
├── desktop/
├── tablet/
├── mobile/
└── notes.md
```

## Exit Criteria

- Every route has a reference screenshot.
- Every important interactive state has a reference screenshot.
- The viewport and URL for each screenshot are documented.
- Known current defects are listed instead of being mistaken for migration regressions.
