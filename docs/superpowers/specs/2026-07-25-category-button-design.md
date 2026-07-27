# Category Card Button Redesign

## Purpose
Update the circular icon button in the services category cards (`.sp-card`) to be a wide, pill-shaped button containing both the arrow icon and the text "أستكشف الخدمة".

## Architecture / HTML
We will use the existing `.sp-arrow-btn` button element to minimize changes.
- In `services.html` (and dynamically in JavaScript if applicable), update the button content from just an SVG to an SVG and a text `<span>`.

```html
<button class="sp-arrow-btn" aria-label="استكشف الخدمة [اسم الخدمة]">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
    <span>أستكشف الخدمة</span>
</button>
```

## CSS Styling (`services.css`)
Modify the `.sp-arrow-btn` class:
- **Shape:** Change from fixed square to flexible width (e.g. `width: 100%` or specific padding). Set `border-radius` to a high value like `2rem` or `50px` for a pill shape. Remove fixed `width` and `height`. Add horizontal and vertical padding.
- **Layout:** It is already a flex container. We will add `gap: 0.5rem;` to space the icon and text.
- **Alignment:** Change `align-self: flex-start;` to `align-self: stretch;` or `center;` to make it span the card width or center it.
- **Typography:** Set text color, font-weight, and font-size for the inner `span`.

## Interactions
- **Hover State:** Keep the existing logic where `.sp-card:hover` changes the `.sp-arrow-btn` background color and border color to the primary color.
- Add a CSS rule to change the inner `span` text color to `#ffffff` (white) on hover, matching the SVG stroke color change.

## Error Handling / Edge Cases
- Ensure the button text fits within the card width on smaller screens without overflowing. Using flexbox and `align-items: center` with appropriate padding should handle this.
- Check `script.js` to ensure dynamically generated cards (like sub-categories) also get the updated button structure.