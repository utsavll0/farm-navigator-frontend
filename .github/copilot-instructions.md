# Copilot Instructions

- **Stack & entry**: Vite + React + TypeScript with Tailwind/shadcn-ui, Framer Motion animations, Recharts for charts, React Router for pages, TanStack Query provider already wired. App mounts in main.tsx and routes live in src/App.tsx.
- **Routing pattern**: BrowserRouter + Routes in src/App.tsx; sidebar nav items live in src/components/layout/AppLayout.tsx. When adding a page, register both the route and the navItems array to keep navigation in sync.
- **Layout**: Pages typically wrap content with AppLayout (sidebar + responsive mobile header + padded main). Keep new pages using this layout so spacing, gradients, and mobile toggle stay consistent.
- **Design tokens**: src/index.css defines custom HSL tokens (forest/amber/earth), gradients (gradient-hero/card/sidebar), and shadow utilities (shadow-card, shadow-card-hover). Prefer these tokens over ad-hoc colors; font is Outfit via Google Fonts.
- **Data model**: Static mock data and TS interfaces for Farm, Animal, Movement live in src/data/mockData.ts, including color maps (animalTypeColors, purposeColors) and getAnimalIcon. Keep IDs consistent when cross-linking animals, farms, and movements.
- **Dashboard components**: Reusable tiles in src/components/dashboard (StatCard, AnimalDistributionChart, FarmCapacityChart, MovementTrendChart, RecentMovements) pull from mockData and use Recharts + Framer Motion. Match their prop shapes and animation patterns when extending.
- **Movement map**: src/pages/MovementMap.tsx renders a custom SVG map from farm coords; helpers toSvgX/toSvgY depend on computed min/max lat/lng. Update bounds logic if adding faraway farms to avoid cramped rendering; purpose colors come from mockData.
- **Tables & filters**: src/pages/Animals.tsx uses Tailwind + shadcn Table and Select components with local sorting/filtering; follow this pattern for similar list views.
- **Farms page**: src/pages/Farms.tsx sorts farms by animalCount, shows capacity bars animated with Framer Motion, and lists animals per farm from mockData. Keep derived metrics in-page and rely on mockData for source of truth.
- **Auth screen**: src/pages/Auth.tsx is a UI stub (local state + setTimeout) and uses toast from hooks/use-toast plus shadcn inputs/buttons; wire real auth by replacing the timeout.
- **Utilities & UI kit**: cn helper in src/lib/utils.ts (clsx + tailwind-merge). shadcn components live under src/components/ui; prefer composing existing primitives instead of recreating controls.
- **Toasts & tooltips**: Global Toaster, Sonner, and TooltipProvider are mounted in App, so child components can call hooks/use-toast or shadcn toast primitives without extra providers.
- **Icons**: lucide-react drives most icons; animal glyphs are emoji via getAnimalIcon in mockData. Keep icon usage consistent.
- **Responsive behavior**: Tailwind classes cover most responsiveness; use hooks/use-mobile.tsx if you need to branch on breakpoint in code. Sidebar mobile toggle is handled inside AppLayout.
- **Lint/build**: npm run dev for local, npm run build or npm run build:dev for bundles, npm run preview to serve build, npm run lint for ESLint. No tests configured.
- **File organization**: Pages under src/pages, shared layout in src/components/layout, dashboard widgets in src/components/dashboard, general-purpose utilities in src/lib. Place new domain data alongside mockData until real APIs exist.
- **Style caution**: App.css contains Vite starter styles and is largely unused; prefer index.css utilities and Tailwind classes instead of editing App.css.

Ask for clarification if a section is missing or if new workflows emerge.
