# Formora

Formora is a mobile-first fitness and coaching product concept. This repository provides its web application and shared-service foundation; it intentionally does not implement product flows yet.

## Technology

- **Workspace:** pnpm + Turborepo
- **Web:** Next.js App Router, React, TypeScript
- **UI foundation:** Tailwind CSS and shadcn/ui-compatible configuration
- **Backend:** Next.js Route Handlers and Server Actions
- **Data and identity:** Supabase (PostgreSQL, Auth, and Storage when needed)
- **Validation:** Zod
- **Quality:** ESLint, Prettier, strict TypeScript

## Repository layout

```text
apps/
  web/                 Next.js application and future feature-based routes
packages/
  auth/                Shared Supabase session and authorization helpers
  config/              Shared TypeScript, ESLint, and Prettier configuration
  database/            Supabase clients, database types, and integration
  ui/                  Shared UI utilities and shadcn/ui foundation
  utils/               Small framework-independent utilities
  validators/          Reusable Zod validation schemas
supabase/
  migrations/          Versioned SQL changes for the hosted project
docs/
  ARCHITECTURE.md      System boundaries, data flow, and extension strategy
  DATABASE.md         Supabase and migration workflow
  DEVELOPMENT.md      Local development and contribution conventions
```

The existing visual mockups and preview are preserved separately in the sibling `HTML Tmeplate` directory and are not part of this workspace.

## Prerequisites

- Node.js 22.12 or later
- pnpm 10.33 or later
- Access to the team's Supabase project for integration work

## Getting started

Install workspace dependencies from the repository root:

```sh
pnpm install
```

Copy `apps/web/.env.example` to `apps/web/.env.local` and set the hosted Supabase project URL and public anon/publishable key. These browser-safe values are not service-role credentials. The app connects directly to the team's hosted Supabase project; no local Supabase stack or Docker is used.

Start the web application:

```sh
pnpm dev
```

The web app is available at [http://localhost:3000](http://localhost:3000).

For the complete console-by-console startup and manual test checklist, see [docs/MANUAL-TESTING.md](docs/MANUAL-TESTING.md).

New team members should start with the [team setup guide](docs/SETUP.md).

Interactive API documentation is available at [http://localhost:3000/api-docs](http://localhost:3000/api-docs), with the OpenAPI 3.0 document at [http://localhost:3000/api/openapi.json](http://localhost:3000/api/openapi.json). The API includes a liveness endpoint at `/api/health` and a hosted Supabase connectivity check at `/api/health/supabase`; add operations to the OpenAPI document as Route Handlers are introduced.

## Workspace commands

| Command             | Purpose                                             |
| ------------------- | --------------------------------------------------- |
| `pnpm dev`          | Start the Next.js app in development mode           |
| `pnpm build`        | Build workspace packages and the web app with Turbo |
| `pnpm lint`         | Run ESLint across workspace packages                |
| `pnpm typecheck`    | Run TypeScript checks across the workspace          |
| `pnpm format`       | Format tracked and source files with Prettier       |
| `pnpm format:check` | Check formatting without changing files             |

## Environment and secrets

The web app currently needs only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. The public anon key is intended for browser use and must be protected by database Row Level Security policies when application tables are introduced. Never add a Supabase service-role key to a `NEXT_PUBLIC_*` variable or expose it to client code. No service-role key is needed for this foundation.

## Scope and next steps

This repository contains an application shell and shared integration foundations, not Formora's business features. Business-specific tables, policies, seed data, authentication screens, dashboards, and PWA functionality are intentionally postponed. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/DATABASE.md](docs/DATABASE.md), and [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) before extending the workspace.
