# Formora Architecture: A Beginner-Friendly Guide

This guide explains how the main parts of Formora fit together without
assuming prior experience with monorepos, Next.js, or Supabase. For setup
instructions, start with [SETUP.md](./SETUP.md).

## The short version

Formora is one repository containing a web application and reusable code
packages. The web application is built with Next.js. It can render pages in the
browser and run trusted server-side code, so we do not need a separate backend
application at this stage. Supabase is a hosted service that the app can use
for authentication, PostgreSQL, and file storage when those features are
introduced.

```mermaid
flowchart LR
    Person[Team member or user] --> Browser
    Browser --> Web[apps/web<br/>Next.js pages and UI]
    Web --> Server[Next.js server<br/>Route Handlers and Server Actions]
    Server --> Shared[Shared packages<br/>auth, database, validators, utils]
    Shared --> Supabase[Hosted Supabase<br/>Auth and PostgreSQL]
    Web --> UI[packages/ui<br/>shared UI foundation]
```

The diagram shows the intended boundaries. Not every future feature or data
flow has been implemented yet.

## What does "monorepo" mean?

A **monorepo** is a single Git repository that holds multiple related
applications and packages. Formora uses **pnpm workspaces** to install and link
them, and **Turborepo** to run commands such as linting, type checking, and
builds across the workspace.

This gives the team one place to manage the app and shared code. Packages can
be reused without copying code between folders. The workspace does not mean
that every folder is one application: `apps/web` is the deployable web app,
while `packages/*` hold code it can reuse.

## The important folders

```text
apps/
  web/                 The Formora website and its server endpoints
packages/
  auth/                Shared helpers for Supabase user identity
  config/              Shared TypeScript, ESLint, and Prettier settings
  database/            Supabase clients and database TypeScript types
  ui/                  Shared UI utilities and component foundation
  utils/               Small general-purpose helpers
  validators/          Reusable Zod input-validation schemas
supabase/
  migrations/          Reviewed SQL changes intended for hosted Supabase
docs/                  Setup, architecture, and testing guides
```

### `apps/web`: the web application

This is the website users open in their browser. It contains the Next.js App
Router, which organizes pages and HTTP endpoints by file and folder.

- Page files render website routes.
- **Route Handlers** implement HTTP endpoints, such as health checks.
- **Server Actions** are server-side functions called by the web UI for
  operations that do not need to be a public HTTP API.
- Feature code can be organized under `apps/web/src/features/<feature>` as the
  product grows.

The app also owns its presentation: React components, Tailwind styling, and
page layout. Shared UI pieces belong in `packages/ui` when there is a real
reuse benefit.

### `packages/`: code reused by the app

Each package has one job:

- `auth` provides common helpers for identifying a signed-in Supabase user.
  Knowing a user's identity is not the same as checking whether they may access
  a particular record.
- `database` creates typed Supabase clients and holds generated or maintained
  database types. Browser-safe clients use only the public project URL and
  anon/publishable key.
- `validators` holds Zod schemas for checking that input has the expected
  shape. Validation does not replace authorization.
- `ui` and `utils` hold reusable presentation and general-purpose helpers.
- `config` keeps shared tool settings consistent across packages.

Shared packages may be used by the app, but should not import app-specific
features from `apps/web`. This keeps dependencies flowing in one understandable
direction.

### `supabase/migrations`: database change history

There is no local Supabase stack in this project. SQL changes are kept as
reviewed files in `supabase/migrations/` and applied to the hosted project
through the Supabase Dashboard SQL Editor. Keep the files and hosted database
in sync; do not make undocumented dashboard-only schema changes.

No Formora business tables, seed data, or Row Level Security policies are
included in the current foundation.

## How a future request should flow

For example, when a future feature submits a form to save data:

1. The browser sends the request to a Route Handler or invokes a Server Action
   in `apps/web`.
2. The server checks the input with a schema from Zod, usually in
   `packages/validators`.
3. The server gets the signed-in user through shared auth/database helpers.
4. The server checks that this user is allowed to perform this operation.
5. The operation reads or writes data in the hosted Supabase project.
6. The app returns a safe result to the browser.

This is the intended pattern, not a feature currently implemented in the app.
When business tables are added, use Row Level Security (RLS) in Supabase as an
additional database-level access control.

## Hosted Supabase and credentials

Each developer's local app can connect to the team's shared hosted development
project. Project URL and public anon/publishable key are configured in that
developer's ignored `apps/web/.env.local`. Production should use a separate
Supabase project whose values are set in the hosting platform's environment
settings.

The public key is designed for client configuration; it is not permission to
read or change all database data. RLS policies must protect application data.
Never put a Supabase `service_role` or secret key in a `NEXT_PUBLIC_*` setting,
browser code, or a committed file.

## Why there is one app, not a separate API app

Next.js can serve both the website and its backend endpoints. For the current
scope, `apps/web` is simpler than running a second API service: one app can
serve pages, Route Handlers, and Server Actions while shared responsibilities
remain in packages.

A separate backend could be considered later if the team has a concrete need
for independent deployment, scaling, runtime, or API consumers. It is not
required by the current foundation.

## What is intentionally future work?

The foundation prepares for future work without implementing product
functionality. Still to be designed and built are:

- Sign-in and account-management screens
- Formora-specific database tables, policies, and seed data
- Dashboards and fitness/coaching workflows
- File-storage buckets and access rules
- PWA manifest, service worker, offline behavior, and install experience
- A native mobile app, if the product later needs one

## Where to go next

- Follow [SETUP.md](./SETUP.md) to install and configure the project.
- Follow [TESTING-GUIDE.md](./TESTING-GUIDE.md) to check it after setup.
- Review the root [README](../README.md) for workspace commands and project
  scope.
