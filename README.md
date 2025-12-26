# Farm Navigator

Farm Navigator is a Vite + React + TypeScript dashboard for monitoring livestock across multiple farms. It ships with mock data, animated charts, and a responsive layout using Tailwind and shadcn-ui.

## Features

- Dashboard with summary cards, capacity charts, and movement trends
- Animal directory with filtering, sorting, and status chips
- Farm overview with capacity bars and per-farm animal breakdowns
- Movement map that visualizes routes between farms
- Auth stub screen ready to wire to a real backend

## Getting started

Prerequisites: Node.js 18+ and npm.

```sh
git clone <your-fork-url>
cd farm-navigator-main
npm install
npm run dev
```

## Available scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run build:dev` — build using development mode
- `npm run preview` — serve the production build locally
- `npm run lint` — run ESLint

## Tech stack

- React + TypeScript
- Vite (SWC) bundler
- Tailwind CSS with custom tokens (forest/amber/earth palette)
- shadcn-ui components
- Framer Motion for animation
- Recharts for data viz
- React Router + TanStack Query wiring

## Project structure

- `src/pages` — top-level pages (Dashboard, Farms, Animals, Movement Map, Auth)
- `src/components` — layout, dashboard widgets, and UI primitives
- `src/data/mockData.ts` — mock farms, animals, and movements
- `src/index.css` — global styles and design tokens

## Notes

- The app currently uses mock data only; replace `src/data/mockData.ts` and wire API calls with TanStack Query when ready.
- Auth is simulated with a timeout; hook it to a real provider to enforce access control.
- Movement map bounds assume the provided farm coordinates; widen bounds if you add distant farms.
