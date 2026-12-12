# WorkFlow AI

Employee operations and request workflow platform. The frontend still uses the Phase 1 mock workflows and temporary in-memory demo authentication. The Supabase client scaffold and initial schema/RLS migration are prepared, but no project is configured and no live authentication or database calls are connected yet.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to verify a production build.

## Supabase client setup (Stage 1)

1. Copy `.env.example` to `.env.local`.
2. Set `VITE_SUPABASE_URL` to your Supabase project URL.
3. Set `VITE_SUPABASE_ANON_KEY` to your project's publishable/anon key.
4. Restart the Vite development server after editing environment variables.

The reusable client is in `src/lib/supabaseClient.js`. It is created lazily when requested and reports a clear error if either variable is missing. `.env.local` is ignored by Git; do not commit it. The anon/publishable key is intended for browser use and must be protected by database Row Level Security. Never put a Supabase service-role key or an OpenAI API key in a `VITE_` variable or frontend source.

The app remains on mock data until later stages are reviewed and implemented. Do not expect real Supabase authentication or database operations yet.

## Database migration (Stage 2)

The initial schema and RLS migration is `supabase/migrations/20261212165000_initial_schema_and_rls.sql`. It defines departments, profiles, requests, approvals, and notifications; seeds the four departments; adds the Auth-to-profile trigger, indexes, constraints, and role-aware read/update policies. Direct client inserts and approval/request updates are intentionally denied so later Edge Functions can validate and perform those actions with trusted server credentials.

This migration has **not** been applied or validated against a PostgreSQL/Supabase instance. A Supabase project URL is still needed before the project can be linked or its migration deployed. The Supabase CLI, Docker, and `psql` are not installed in this environment.

## Sign in to a demo role

Use the corresponding email below and the shared demo password `workflowdemo`:

- Employee: `alex@workflow.demo`
- Manager: `jordan@workflow.demo`
- Admin: `taylor@workflow.demo`

Alternatively, create an employee demo account from the signup page. New accounts and passwords exist only in application memory for the current page session and are cleared on refresh. Passwords are never written to browser storage. The existing mock request and notification data may still persist in local storage.

## Demo limitations

- Authentication is temporary and is **not secure for production**.
- Newly registered accounts are assigned the Employee role. Manager and Admin access is available only through the seeded demo accounts above.
- Requests, approvals, notifications, and analytics still use local mock data; Supabase is not connected and OpenAI is not integrated.
- The visual activity preview on the authentication page is illustrative rather than live data.

## Phase 2 status

- **Stage 1:** Client and environment scaffold added and configured locally in the ignored `.env.local`. No Supabase Auth or database calls are connected yet.
- **Stage 2:** Initial migration and RLS policies authored, but not applied or database-tested because no Supabase project/URL is available.
- **Stages 3–9:** Not started.
