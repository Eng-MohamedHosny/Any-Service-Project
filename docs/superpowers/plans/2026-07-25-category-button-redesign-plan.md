# Category Card Button Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the small circular arrow button in services category cards into a wide pill shape containing text and the arrow icon.

**Architecture:** We are updating the existing HTML structure and CSS styling for the `.sp-arrow-btn` class to maintain compatibility and minimize disruption. 

**Tech Stack:** HTML, CSS, JavaScript (Vanilla DOM manipulation)

## Global Constraints

- Must match the visual design of the provided reference image (pill shape, centered text and icon).
- The text must be strictly "أستكشف الخدمة" (Explore the service).
- The button text and icon stroke color must turn `#ffffff` (white) upon `.sp-card` hover.
- Background color of the button must change to primary color upon `.sp-card` hover.

---

### Task 1: Update HTML Structure in `services.html`

**Files:**
- Modify: `services.html`

**Interfaces:**
- Consumes: Existing `<button class="sp-arrow-btn">` structure.
- Produces: Updated button structure with a text `<span>`.

- [ ] **Step 1: Write the failing test**

*(Visual CSS/HTML change, skipping explicit automated unit test. Verification is manual visual inspection)*

- [ ] **Step 2: Write minimal implementation**

Use a tool to find all instances of `<button class="sp-arrow-btn"` in `services.html`. Update their inner HTML.

Before:
```html
<button class="sp-arrow-btn" aria-label="...">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
</button>
```

After:
```html
<button class="sp-arrow-btn" aria-label="...">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
    <span>أستكشف الخدمة</span>
</button>
```
*Note: The `aria-label` attribute value varies per card, ensure it is preserved during replacement.*

- [ ] **Step 3: Run test to verify it passes**

Visual check in browser to ensure the text "أستكشف الخدمة" appears inside the buttons in `services.html`, although it will look broken until CSS is updated.

- [ ] **Step 4: Commit**

```bash
git add services.html
git commit -m "feat: add text to category buttons in html"
```

---

### Task 2: Update JavaScript Dynamic Rendering

**Files:**
- Modify: `script.js`

**Interfaces:**
- Consumes: Existing DOM manipulation logic rendering `.sp-card` elements.
- Produces: Updated DOM nodes with the new `<span>أستكشف الخدمة</span>` inside `.sp-arrow-btn`.

- [ ] **Step 1: Write the failing test**

*(Visual JS change, skipping explicit automated unit test. Verification is manual visual inspection)*

- [ ] **Step 2: Write minimal implementation**

Find where `.sp-card` HTML strings are constructed in `script.js` (look for backticks and HTML template literals).

Update the button string:
Before:
```javascript
<button class="sp-arrow-btn" aria-label="استكشف الخدمة ${category.name}">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
</button>
```

After:
```javascript
<button class="sp-arrow-btn" aria-label="استكشف الخدمة ${category.name}">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
    <span>أستكشف الخدمة</span>
</button>
```
*Note: The exact variable name for `category.name` might differ, adapt to existing code.*

- [ ] **Step 3: Run test to verify it passes**

Visual check in browser by triggering dynamic loading (e.g., clicking a category to view sub-categories) to ensure the text appears inside the dynamically generated buttons.

- [ ] **Step 4: Commit**

```bash
git add script.js
git commit -m "feat: update dynamic rendering of category buttons"
```

---

### Task 3: Update CSS Styling for Pill Shape and Layout

**Files:**
- Modify: `services.css`

**Interfaces:**
- Consumes: The updated HTML structure from Task 1 and 2.
- Produces: The final visual representation matching the spec.

- [ ] **Step 1: Write the failing test**

*(Visual CSS change, skipping explicit automated unit test. Verification is manual visual inspection)*

- [ ] **Step 2: Write minimal implementation**

Update `.sp-arrow-btn` in `services.css`.

Locate:
```css
.sp-arrow-btn {
	width: 3.6rem;
	height: 3.6rem;
	border-radius: 50%;
    /* ... other styles */
	align-self: flex-start;
}
```

Replace with:
```css
.sp-arrow-btn {
	width: 100%;
	min-height: 3.6rem;
	padding: 0.8rem 1.5rem;
	border-radius: 2rem;
	background-color: #ffffff;
	border: 1px solid #eef0f2;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 0.5rem;
	cursor: pointer;
	transition: all 0.2s ease;
	align-self: center;
}

.sp-arrow-btn span {
	font-family: 'IBM Plex Sans Arabic', sans-serif;
	font-size: 1rem;
	font-weight: 500;
	color: #64748b;
	transition: all 0.2s ease;
}
```

- [ ] **Step 3: Run test to verify it passes**

Visual check in browser. The button should now be wide, pill-shaped, centered, and have the text next to the icon.

- [ ] **Step 4: Commit**

```bash
git add services.css
git commit -m "style: reshape category button to pill format"
```

---

### Task 4: Implement Hover Interactions

**Files:**
- Modify: `services.css`

**Interfaces:**
- Consumes: The basic styling from Task 3.
- Produces: The interactive hover states defined in the spec.

- [ ] **Step 1: Write the failing test**

*(Visual CSS change, skipping explicit automated unit test. Verification is manual visual inspection)*

- [ ] **Step 2: Write minimal implementation**

Locate existing hover rules in `services.css`:
```css
.sp-card:hover .sp-arrow-btn {
	background-color: var(--main-color);
	border-color: var(--main-color);
}

.sp-card:hover .sp-arrow-btn svg {
	stroke: #ffffff;
}
```

Add a new rule for the text span:
```css
.sp-card:hover .sp-arrow-btn span {
	color: #ffffff;
}
```

- [ ] **Step 3: Run test to verify it passes**

Visual check in browser. Hover over a category card. The button background should change, and *both* the arrow icon and the text should turn white.

- [ ] **Step 4: Commit**

```bash
git add services.css
git commit -m "style: add text color change on button hover"
```