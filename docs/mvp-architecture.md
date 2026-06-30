# Gully Trader MVP Architecture

## Product shape

The scaffold is intentionally split into two experiences:

- Marketing surface at `/` for positioning, SEO growth, and conversion
- Authenticated product shell for journaling, analytics, imports, reports, psychology, and risk

## Frontend routes

- `/` landing page
- `/sign-in` auth entry
- `/dashboard` combined journal analytics
- `/journals` and `/journals/new`
- `/trades`
- `/imports`
- `/analytics`
- `/reports`
- `/risk`
- `/psychology`

## Data model choices

- `public.users` mirrors `auth.users` so product metadata, timezone, and admin access stay queryable inside the app schema.
- `journals` support soft deletion through `deleted_at` and a generated `recover_until` field.
- `trades` keep broker charges as first-class columns because Indian fee analysis is part of the product edge.
- `dedupe_key` supports duplicate import detection without forcing a single broker-specific identity format.
- `seo_pages`, `blogs`, and `templates` are separated so the admin panel can scale content use cases without overloading one table.

## Security model

- All user-owned operational tables use Row Level Security.
- `public.is_admin()` centralizes the admin override check.
- Public read access is limited to published content tables.
- Feedback is insertable without attaching a user record, but only the admin can read it.

## Implementation phases

1. Authentication and session plumbing
2. Journal CRUD with live Supabase data
3. Trade capture and trade list filters
4. CSV import parsing, preview, mapping, and dedupe review
5. Analytics aggregation and charts
6. Reporting and export generation
7. Admin CMS for SEO pages, blogs, and templates

