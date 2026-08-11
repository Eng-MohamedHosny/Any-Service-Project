<div dir="ltr">

<p align="center">
  <img src="images/logo.png" alt="أي خدمة — Ay Khedma" width="220" />
</p>

<h1 align="center">Ay Khedma · أي خدمة</h1>

<p align="center">
  <b>On-demand home services booking platform</b> — book trusted technicians for cleaning, maintenance, moving, security systems and more, all from a single Arabic-first, fully responsive web app.
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-18.3-156e57?style=for-the-badge&logo=react&logoColor=white&labelColor=1a1d1f" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-5.4-156e57?style=for-the-badge&logo=vite&logoColor=white&labelColor=1a1d1f" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-3.4-156e57?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=1a1d1f" />
  <img alt="React Router" src="https://img.shields.io/badge/React%20Router-6.26-156e57?style=for-the-badge&logo=reactrouter&logoColor=white&labelColor=1a1d1f" />
  <img alt="Vitest" src="https://img.shields.io/badge/Vitest-2.0-156e57?style=for-the-badge&logo=vitest&logoColor=white&labelColor=1a1d1f" />
</p>

<p align="center">
  <code>RTL</code> · <code>Arabic-first UI</code> · <code>Code-splitting</code> · <code>Feature-based architecture</code>
</p>

---

## ✨ Features

- **8 service categories** — cleaning, finishing & repair, home maintenance, moving & installation, security systems, daily care, landscaping, and car maintenance — each with rich subcategories.
- **Full booking wizard** — 4 steps (request details → date & time → summary → payment) with live price calculation, discount codes, and file attachments.
- **Multiple payment options** — InstaPay, Fawry (simulated), and mobile wallets (Vodafone, Etisalat, Orange, WE) with USSD instructions.
- **Service profile pages** — hero, "what's included", before/after image comparison slider, photo carousel, FAQs, and customer reviews.
- **Smart Arabic search** — normalized Arabic matching (`أ/إ/آ` → `ا`, `ة` → `ه`, `ي` → `ى`) across the whole catalog.
- **Infinite carousels** — seamless auto-scrolling service & testimonial carousels with selection tracking.
- **Chatbot assistant** — floating conversational widget with a full FAQ knowledge base.
- **Branded loading experience** — animated splash/route loaders with the brand logo.
- **Legacy URL compatibility** — every old `.html` route redirects to its React equivalent.
- **Dev inspector** — `react-dev-inspector` enabled in development for one-click component inspection.

## 🛠️ Tech Stack

| Layer          | Technology                                              |
| -------------- | ------------------------------------------------------- |
| **UI Library** | React 18 + React DOM                                    |
| **Build Tool** | Vite 5 (dev server, HMR, code splitting)                |
| **Styling**    | Tailwind CSS 3 + custom design tokens & scoped CSS      |
| **Routing**    | React Router 6 (lazy-loaded, code-split routes)         |
| **Testing**    | Vitest                                                  |
| **Linting**    | ESLint 8 (react, react-hooks, react-refresh)            |
| **Fonts**      | IBM Plex Sans Arabic · Suisse Intl                      |
| **Icons**      | Font Awesome 6                                          |

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18 and **npm** (or your preferred package manager).

### Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd أي\ خدمة

# 2. Install dependencies
npm install
```

### Development

```bash
npm run dev
```

The app runs at `http://localhost:7100` with HMR enabled.

### Production build

```bash
npm run build    # outputs to dist/ (sourcemaps enabled)
npm run preview  # preview the production build locally
```

### Quality checks

```bash
npm run lint     # ESLint — zero warnings allowed
npm test         # Vitest test runner
```

## 📦 Available Scripts

| Script          | Description                                        |
| --------------- | -------------------------------------------------- |
| `npm run dev`   | Start the Vite dev server on port `7100`           |
| `npm run build` | Create an optimized production build in `dist/`    |
| `npm run preview` | Preview the production build locally             |
| `npm test`      | Run the Vitest test suite                          |
| `npm run lint`  | Lint all `js`/`jsx` files (max warnings: 0)        |

## 📸 Screenshots

> Live captures of the app are kept under `images/Screenshots/`.

| Home                                             | Services                                         |
| ------------------------------------------------ | ------------------------------------------------ |
| ![Home](images/Screenshots/home.png)             | ![Services](images/Screenshots/services.png)     |

| Sub-services                                     | Service Profile                                  |
| ------------------------------------------------ | ------------------------------------------------ |
| ![Sub-services](images/Screenshots/sub-services.png) | ![Service profile](images/Screenshots/service-profile.png) |

| Booking — Summary                                | Booking — Payment                                |
| ------------------------------------------------ | ------------------------------------------------ |
| ![Booking summary](images/Screenshots/booking-step-3.png) | ![Booking payment](images/Screenshots/booking-step-4.png) |

| Contact Us                                       | Login                                            |
| ------------------------------------------------ | ------------------------------------------------ |
| ![Contact us](images/Screenshots/contactus.png)  | ![Login](images/Screenshots/login.png)           |

## 🏗️ Architecture

### High-level overview

```
┌──────────────────────────────────────────────────────────────────┐
│                         index.html (RTL shell)                   │
│   Animated splash loader · fonts · icons · libs (flatpickr,      │
│   img-comparison-slider)                                         │
└──────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌──────────────────────────────────────────────────────────────────┐
│                     src/main.jsx  (entry point)                  │
│   ReactDOM · <StrictMode> · <BrowserRouter> · dev Inspector      │
└──────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌──────────────────────────────────────────────────────────────────┐
│                        src/app/  (app shell)                     │
│   AuthProvider  ──►  App.jsx  ──►  Chatbot · BrandLoader         │
│                             │                                     │
│                             ▼                                    │
│                     router.jsx (lazy routes)                     │
│   "/" "/services" "/service-profile" "/booking"                  │
│   "/contact" "/login" + legacy .html redirects                   │
└──────────────────────────────────────────────────────────────────┘
```

### Layered design

The codebase is organized in three layers that keep **presentation**, **feature logic**, and **shared data** decoupled:

1. **`src/data/` — Single source of truth.** The entire service catalog (categories, subcategories, FAQs, carousel/before-after images) lives in `services.js`, with pure helper functions for lookups, Arabic-aware search, service-type detection, and legacy URL parsing. `navigation.js` centralizes nav & footer links. Pages and features never hardcode catalog content.

2. **`src/features/` — Feature modules.** Each business capability is self-contained:
   - `booking/` — a `BookingContext` provider owns the whole wizard state (steps, form, pricing, discount codes, file uploads, payment), while `BookingWizard` + `Step*` components render it.
   - `home/` — hero, services showcase, testimonials, and "why us" sections.
   - `service-profile/` — profile header, details, and reviews.

3. **`src/pages/` + `src/components/` — Presentation.** Pages compose features inside the shared `Layout` (Header + Footer + MediaModal). Reusable UI (`ServiceCard`, `BrandLoader`), layout, chatbot, modal, and the `ErrorBoundary` live in `components/`.

### Routing & code splitting

All pages are loaded lazily with `React.lazy` + `Suspense`, so each route is its own chunk. A custom Vite middleware serves the SPA on legacy `.html` URLs, and the router permanently redirects them to the modern paths.

| Route               | Component            | Legacy URL redirect    |
| ------------------- | -------------------- | ---------------------- |
| `/`                 | `HomePage`           | `/index.html`          |
| `/services`         | `ServicesPage`       | `/services.html`       |
| `/service-profile`  | `ServiceProfilePage` | `/service-profile.html`|
| `/booking`          | `BookingPage`        | `/booking.html`        |
| `/contact`          | `ContactPage`        | `/contact.html`        |
| `/login`            | `LoginPage`          | `/login.html`          |
| `*`                 | 404 page             | —                      |

### State management

| Concern              | Mechanism                                                        |
| -------------------- | ---------------------------------------------------------------- |
| **Authentication**   | `AuthProvider` (React Context) backed by `localStorage`          |
| **Booking wizard**   | `BookingContext` — steps, form, pricing, discounts, payments     |
| **URL state**        | `react-router-dom` search params (`service`, `desc`, `img`, `price`, `discount`) |
| **UI state**         | Local component state + custom hooks (`useInfiniteCarousel`, `useReveal`) |

### Design system

Styling is driven by a curated Tailwind theme (`tailwind.config.js`) that encodes the brand identity:

- **Brand green** `#156e57` with light/dark variants (`brand`, `brand-dark`, `brand-light`).
- **Surface & border scales** (`surface`, `border`) and a full **text color palette**.
- **Rounded corner scale** — from `0.8rem` to `3.2rem` for consistent card/modal geometry.
- **Shadow scale** (`sm` → `xl` + `card`) for depth.
- **Purpose-built z-index scale** (`dropdown` → `chatbot`) to keep overlays consistent.
- **Custom keyframes** for reveal-on-scroll, floating elements, typing indicators, and carousel motion.

Custom fonts: **IBM Plex Sans Arabic** (primary UI) and **Suisse Intl** (display). Global styles live in `src/styles/index.css`, with scoped stylesheets for the chatbot and service-profile pages.

### Migration path

This repository began as a **static multi-page HTML/CSS/JS site** (`legacy_code/`). It has been fully migrated to a React + Tailwind SPA while preserving:

- **Visual parity** — the same design system and art direction (`visual-reference/` documents the target at desktop/tablet/mobile).
- **URL stability** — all old `.html` URLs redirect seamlessly to new routes.
- **Data fidelity** — the service catalog, FAQs, and copy were carried into the central data layer.

## 🧱 Project Structure

<pre dir="ltr" lang="en">
أي خدمة/
├── src/                              # React application source
│   ├── app/                          # App shell, router & providers
│   │   ├── App.jsx                   # Root: providers + chatbot + loader + inspector
│   │   ├── router.jsx                # Lazy routes + legacy redirects + 404
│   │   └── providers/
│   │       └── AuthProvider.jsx      # Login state (localStorage-backed)
│   ├── components/                   # Shared, reusable components
│   │   ├── ErrorBoundary.jsx         # Global error boundary
│   │   ├── chatbot/
│   │   │   └── Chatbot.jsx           # Floating support chatbot
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   └── Layout.jsx            # Header + main + footer + media modal
│   │   ├── modal/
│   │   │   └── MediaModal.jsx        # Image/video lightbox
│   │   └── ui/
│   │       ├── BrandLoader.jsx       # Animated branded splash
│   │       └── ServiceCard.jsx       # Reusable service card
│   ├── data/                         # Single source of truth (no hardcoded content in UI)
│   │   ├── navigation.js             # Nav & footer links
│   │   └── services.js               # Catalog, FAQs, search, pricing, helpers
│   ├── features/                     # Feature-based business modules
│   │   ├── booking/
│   │   │   ├── components/
│   │   │   │   ├── BookingWizard.jsx
│   │   │   │   ├── StepDateTime.jsx
│   │   │   │   ├── StepDetails.jsx
│   │   │   │   ├── StepPayment.jsx
│   │   │   │   └── StepSummary.jsx
│   │   │   └── context/
│   │   │       └── BookingContext.jsx  # Wizard state, pricing, discounts, payments
│   │   ├── home/
│   │   │   └── components/
│   │   │       ├── HeroSection.jsx
│   │   │       ├── ServicesShowcase.jsx
│   │   │       ├── TestimonialsSection.jsx
│   │   │       └── WhyUsSection.jsx
│   │   └── service-profile/
│   │       └── components/
│   │           ├── ProfileHeader.jsx
│   │           ├── Reviews.jsx
│   │           └── ServiceDetails.jsx
│   ├── hooks/                        # Custom hooks
│   │   ├── useInfiniteCarousel.js    # Seamless auto-scrolling carousel logic
│   │   └── useReveal.jsx             # IntersectionObserver scroll reveals
│   ├── pages/                        # Route-level pages
│   │   ├── HomePage.jsx
│   │   ├── ServicesPage.jsx
│   │   ├── ServiceProfilePage.jsx
│   │   ├── BookingPage.jsx
│   │   ├── ContactPage.jsx
│   │   └── LoginPage.jsx
│   ├── styles/
│   │   ├── index.css                 # Tailwind + global styles
│   │   ├── chatbot.css               # Chatbot-specific styles
│   │   └── service-profile.css       # Profile-specific styles
│   └── main.jsx                      # React entry point
├── legacy_code/                      # Original static HTML/CSS/JS (pre-migration)
├── images/                           # Static assets: logos, icons, service media
│   └── favicons/                     # Favicon variants
├── fonts/                            # Local font files
├── visual-reference/                 # Design screenshots (desktop / tablet / mobile)
│   ├── desktop/
│   ├── mobile/
│   └── mobile-small/
├── docs/                             # Project documentation
├── index.html                        # HTML shell (RTL, splash loader, fonts)
├── package.json
├── package-lock.json
├── vite.config.js                    # Vite + aliases + legacy-route middleware
├── tailwind.config.js                # Design tokens & theme
├── postcss.config.js
├── app.json
└── eas.json
</pre>

> Developer-only folders (`.agents/`, `.opencode/`, `.superpowers/`), dependencies (`node_modules/`), build output (`dist/`), logs and local secrets (`.env.local`) are intentionally git-ignored.

## 🤝 Contributing

1. Fork the repository and create a feature branch.
2. Keep changes focused and consistent with the existing architecture (data in `src/data`, feature logic in `src/features`, presentation in `src/pages` & `src/components`).
3. Run `npm run lint` and `npm test` before opening a pull request.
4. For UI changes, capture updated screenshots into `visual-reference/` (desktop, tablet, mobile).

</div>
