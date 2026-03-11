# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── savor/              # Savor luxury restaurant website
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## Savor Restaurant Website (`artifacts/savor`)

A luxury fine-dining website for "Savor". Pure frontend app with no backend — all data from mock data files.

### Tech Stack
- React 19 + Vite
- Tailwind CSS v4
- Framer Motion (animations, page transitions)
- React Three Fiber + Drei (3D elements)
- Wouter (routing)
- Lucide React (icons)

### Pages
- `/` — Home: Hero with 3D geometry, parallax section, dish carousel, reservation CTA
- `/menu` — Menu: sticky sidebar, category filter, animated cards
- `/team` — Team: chef grid with grayscale-to-color hover
- `/wines` — Wine Cellar: filter by Red/White/Sparkling, expandable tasting notes
- `/gallery` — Gallery: masonry grid, lightbox modal
- `/events` — Private Events: info + pricing calculator
- `/reservations` — Multi-step booking wizard (Date → Time → Details → Confirm)

### Design
- Dark luxury theme: Deep Charcoal (#0a0a0a), Gold (#D4AF37), Cream (#f5f5f5)
- Fonts: Playfair Display (headings), Lato (body)
- Custom cursor on desktop
- Mobile drawer navigation

### Data
- All data in `src/data/mock.ts` — menu, team, wines, gallery, testimonials
- Reservation submission is simulated (mock async with delay)

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references
