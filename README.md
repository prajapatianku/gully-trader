# Gully Trader

Gully Trader is a web-first trading journal MVP scaffold for Indian traders, with support for forex and crypto journals in USD-based accounts.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui-style primitives
- Supabase Auth, Postgres, Storage, and Row Level Security
- Recharts for performance visualizations

## Included in this scaffold

- Marketing landing page aligned to the product positioning
- Auth entry route for email/password and Google OAuth
- App shell with routes for dashboard, journals, trades, imports, analytics, reports, risk, and psychology
- Shared UI primitives and sample data to unblock product design and frontend iteration
- Supabase schema covering journals, trades, imports, reports, content tables, and admin-managed surfaces
- Row Level Security policies for user-owned trading data

## Quick start

1. Install dependencies with `npm install` or `pnpm install`.
2. Copy `.env.example` to `.env.local` and add your Supabase project keys.
3. Run `npm run dev`.
4. Apply the SQL migration in `supabase/migrations/202606300001_initial_schema.sql`.

## Next implementation steps

1. Wire Supabase auth flows for email/password and Google OAuth.
2. Replace sample dashboard data with live journal and trade aggregates.
3. Build the CSV parsing and mapping workflow backed by `imports` and `import_logs`.
4. Add export workers for CSV, Excel, and PDF reports.
5. Add rate limiting at the edge for auth, feedback, and import endpoints.

## Notes

- The current repo was empty before this scaffold, so this pass focuses on a strong MVP foundation instead of pretending the full product is already built.
- Dependencies were not installed automatically in this environment yet.

