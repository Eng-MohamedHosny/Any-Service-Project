# Subplan: Shared Shell And Service Data

## Objective

Remove the largest sources of duplication while preserving the existing output.

## Shared Components

- `Header`
- `DesktopNavigation`
- `MobileNavigation`
- `AuthControls`
- `ProfileDropdown`
- `Footer`
- `MediaModal`
- `Chatbot`
- `Button`
- `IconButton`
- `Modal`
- `CarouselControls`

## Shared Behavior Rules

- Use React event handlers instead of inline `onclick` attributes.
- Register document and window listeners in one controlled effect.
- Clean up every listener, timer, interval, and observer.
- Render user-provided text as text, never as untrusted HTML.
- Preserve the logged-in local-storage flag temporarily for compatibility.
- Preserve active navigation styling per route.

## Service Catalog

Create one source for:

- Stable service IDs and slugs
- Arabic display names
- Category names
- Descriptions
- Card images
- Subcategories
- Profile galleries
- Before/after images
- Included-service lists
- Features
- FAQs
- Booking metadata and base prices

## Compatibility Helpers

Create small helpers for:

- Reading existing query parameters
- Mapping old Arabic values to stable service IDs
- Generating legacy booking URLs while migration is in progress
- Validating image URLs and applying a safe fallback

## Exit Criteria

- Header and footer are rendered from one implementation.
- Shared modals and chatbot are rendered from one implementation.
- The same catalog data powers home, services, profile, and booking views.
- No page loads duplicate application listeners.
- Existing navigation and query parameters continue to work.
