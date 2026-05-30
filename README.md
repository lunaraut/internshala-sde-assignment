# Internshala Search Page — React Replica

A clean, responsive replica of [Internshala's internship search page](https://internshala.com/internships/) built with **React + Vite + Tailwind CSS** as an SDE (Web) Internship assignment.

## Features

- Fetches live internships from `https://internshala.com/hiring/search`, with a graceful fallback to a bundled JSON snapshot when the live endpoint is unreachable (e.g. CORS, network).
- Client-side filtering (per spec):
  - **Profile** (searchable multi-select)
  - **Location** (searchable multi-select)
  - **Max duration** (range slider, 1–12 months)
  - **Min stipend** (range slider, ₹0–₹50,000)
  - **Work from home** & **Part-time** toggles
- Keyword search across title, company, and profile (debounced)
- Sort by relevance, stipend (high → low), or duration (short → long)
- Infinite scroll (batches of 10)
- Fully responsive: sticky sidebar on desktop, slide-in drawer on mobile
- Loading skeletons, empty state, source banner
- Accessible: labels on all inputs, keyboard-dismissible drawer, focus rings

## Tech stack

- **Vite + React 19**
- **Tailwind CSS v3** (utility-first styling, brand color `#008bdc`)
- **lucide-react** for icons

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Project structure

```
src/
├── api/internships.js              # live fetch + mock fallback
├── hooks/
│   ├── useInternships.js           # load data once
│   ├── useFilteredInternships.js   # memoized filter + sort
│   └── useInfiniteScroll.js        # IntersectionObserver paging
├── utils/
│   ├── normalize.js                # raw API shape → app shape
│   ├── parseDuration.js
│   └── stipend.js
├── components/
│   ├── layout/         # Navbar, Footer, MobileDrawer
│   ├── filters/        # FiltersPanel, MultiSelectFilter, RangeFilter, ToggleFilter
│   ├── internship/     # InternshipCard, InternshipList, InternshipSkeleton
│   ├── SearchBar.jsx
│   └── SortDropdown.jsx
├── App.jsx
└── index.css
public/
└── mock-internships.json           # fallback dataset (~30 items)
```

## How the data flow works

1. `useInternships` runs on mount and calls `fetchInternships()`.
2. `fetchInternships()` tries the live Internshala endpoint first. If it succeeds, the response is normalized via `normalizeInternships()` and tagged `source: 'live'`. If it fails for any reason, the bundled mock JSON is loaded and tagged `source: 'mock'`.
3. The raw `{ internships_meta, internship_ids }` payload is converted to an ordered list of normalized `Internship` objects.
4. `useFilteredInternships(items, filters, sort)` produces a memoized derived list — this is the single source of truth for filtering.
5. `useInfiniteScroll(filtered, 10)` slices the list for rendering and grows the visible window as the user scrolls.

## A note on the live API

The live Internshala endpoint is protected by CORS / session cookies and typically blocks direct browser requests from third-party origins. When that happens, the app silently falls back to the bundled mock dataset and shows a small banner so reviewers can see the design intent. All filtering and sorting behavior is identical in both modes.

## Deployment (Vercel)

1. Push this folder to GitHub.
2. Import the repo on [vercel.com](https://vercel.com/new). Vite is auto-detected.
3. Build command: `npm run build` &nbsp;·&nbsp; Output directory: `dist`
4. Deploy. No environment variables required.

## Links

- **GitHub:** _add repo URL after pushing_
- **Live demo:** _add Vercel URL after deploying_
