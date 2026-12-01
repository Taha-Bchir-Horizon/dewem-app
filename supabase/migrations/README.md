# Database migrations

Add reviewed, timestamped SQL migrations here as the product schema is designed. No business tables or seed data are included in the initial architecture foundation.

Apply approved migration SQL to the team's hosted project through the Supabase Dashboard SQL Editor. Keep each applied change represented by its committed migration file; do not make undocumented dashboard-only schema changes.

Update `packages/database/src/database.types.ts` when application tables are introduced. This project does not use Supabase CLI type generation or a local Supabase stack.
