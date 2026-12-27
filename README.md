# Ashritha Group — Corporate Brand Showcase Website

A frontend-only corporate brand showcase for **Ashritha Group**, uniting **Ashritha Supermarket** and **Ashritha Chit Funds** inside a single React + TypeScript + Vite codebase with independent visual identities, organized local JSON content, and a persistent floating **Unified Business Dock**.

---

## Key Features

- **Unified Business Dock (`src/components/UnifiedDock.tsx`)**:
  - Persistent bottom-center glassmorphic floating dock accessible across every route and viewport size.
  - Dynamically adapts its surface and active pill indicator to the active business (`Leaf Green & Cream` for Ashritha Supermarket, `Burnished Brass & Deep Navy` for Ashritha Chit Funds).
  - Radial circular `clip-path` reveal transition originating from the dock center when switching businesses (honors `prefers-reduced-motion`).
  - Keyboard-accessible controls with `aria-current="page"` and live screen-reader announcements.

- **Ashritha Supermarket (`/supermarket/*`)**:
  - Warm editorial retail aesthetic (`Nunito` + `DM Sans`, Leaf Green `#14583F`, Mango `#FFBF38`, Tomato `#B63824`, Warm Cream `#FFFAEF`).
  - Covers Homepage & Hero, About, Brand Story, Mission & Vision, Interiors & Infrastructure Showcase, 6 Store Zones & In-Store Experience, Quality & Freshness Standards, Curated Photo Gallery (with accessible Lightbox), Store Locations, and Contact Information.

- **Ashritha Chit Funds (`/chit-funds/*`)**:
  - Authoritative financial stewardship aesthetic (`Playfair Display` + `Inter`, Deep Navy `#132C46`, Heritage Teal `#00695F`, Burnished Brass `#B68C47`, Archival Paper `#FAF8F2`).
  - Covers Homepage & Hero, About, Brand Story, Mission & Vision, Chit Fund Services Overview, Interactive 20-Seat Conceptual Cycle Walkthrough & Glossary, Company Values & Customer Commitment, Office & Infrastructure Showcase, Branch Locations, Contact Channels, and Disclosures & Privacy.

---

## Scope Compliance

This showcase strictly honors every project boundary:
- **No** product catalogues, SKU lists, or pricing tables
- **No** search bars or filtering controls
- **No** e-commerce, cart, or checkout flows
- **No** financial calculators, sliders, or plan comparisons
- **No** online registrations, payments, login portals, or customer dashboards
- **No** contact submission forms, backend services, databases, or external APIs

All unverified business details (addresses, phone numbers, registration IDs, founding histories, mission/vision drafts) are clearly labeled with placeholder tags so stakeholders can verify and update them directly inside `src/data/`.

---

## Project Structure

```text
├── public/
│   ├── assets/                 # Optimized .webp visual assets
│   ├── favicon.svg             # Brand favicon
│   ├── robots.txt
│   └── _redirects              # Static host SPA routing fallback
├── src/
│   ├── components/
│   │   ├── BrandEmblems.tsx    # Custom inline SVG marks and dock icons
│   │   ├── PlaceholderBadge.tsx
│   │   ├── RevealSection.tsx   # IntersectionObserver entrance wrapper
│   │   ├── SeoHead.tsx         # Per-route document title & meta updates
│   │   ├── UnifiedDock.tsx     # Floating business switcher dock
│   │   ├── chitfunds/          # Chit Funds layout & SVG cycle diagrams
│   │   └── supermarket/        # Supermarket layout & drawer header
│   ├── context/
│   │   └── ShowcaseContext.tsx # Active business state & circular reveal triggers
│   ├── data/
│   │   ├── group.json          # Ashritha Group & dock metadata
│   │   ├── supermarket.json    # Complete Supermarket copy & placeholder entries
│   │   ├── chitFunds.json      # Complete Chit Funds copy & placeholder entries
│   │   └── index.ts            # Typed data exports
│   ├── pages/
│   │   ├── supermarket/        # Home, About, Experience, Gallery, Stores, Privacy
│   │   └── chitfunds/          # Home, About, HowItWorks, Office, Branches, Disclosures
│   ├── styles/
│   │   ├── base.css            # Global resets, skip link, dock reveal keyframes
│   │   ├── dock.css            # Unified floating dock styles
│   │   ├── supermarket.css     # Supermarket design tokens & responsive layouts
│   │   └── chitfunds.css       # Chit Funds design tokens & responsive layouts
│   ├── types/
│   │   └── showcase.ts         # TypeScript interfaces for JSON schemas
│   ├── App.tsx                 # Route definitions & viewport transition container
│   └── main.tsx
├── design-reference/           # Preserved original HTML/CSS design canvas export
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json                 # Vercel SPA rewrite configuration
└── vite.config.ts
```

---

## Setup & Development

### Prerequisites
- **Node.js** `>= 20.x` (tested on `v24.14.0`)
- **npm** `>= 10.x` (tested on `11.9.0`)

### Install Dependencies
```bash
npm install
```

### Start Local Development Server
```bash
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173`).

### Type-Check & Create Production Build
```bash
npm run typecheck
npm run build
```
The deployment-ready static bundle is output to `dist/`.

### Preview Production Build Locally
```bash
npm run preview
```

---

## Updating Content

All textual copy, image paths, navigation labels, placeholder notices, store locations, and branch entries live inside:
- `src/data/group.json`
- `src/data/supermarket.json`
- `src/data/chitFunds.json`

Once verified corporate details (legal entity names, registered offices, store/branch addresses, hours, and phone lines) are ready, update the corresponding JSON fields and remove `"isPlaceholder": true` / placeholder badges as needed.
