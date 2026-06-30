create extension if not exists pgcrypto;

create type public.base_currency_t as enum ('INR', 'USD');
create type public.market_type_t as enum ('options', 'equity', 'futures', 'forex', 'crypto');
create type public.trading_style_t as enum ('scalping', 'intraday', 'swing', 'positional');
create type public.trade_direction_t as enum ('long', 'short');
create type public.trade_status_t as enum ('open', 'closed', 'cancelled', 'breakeven');
create type public.import_source_t as enum ('broker_csv', 'generic_csv');
create type public.report_format_t as enum ('csv', 'excel', 'pdf');
create type public.content_status_t as enum ('draft', 'published', 'archived');

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text,
  avatar_url text,
  timezone text not null default 'Asia/Kolkata',
  base_currency public.base_currency_t not null default 'INR',
  is_admin boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.email, concat(new.id::text, '@placeholder.local')),
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do update
  set email = excluded.email,
      full_name = coalesce(excluded.full_name, public.users.full_name),
      avatar_url = coalesce(excluded.avatar_url, public.users.avatar_url),
      updated_at = timezone('utc', now());

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_auth_user();

create or replace function public.is_admin(requested_user uuid default auth.uid())
returns boolean
language sql
security definer
set search_path = public
as $$
  select coalesce(
    (
      select u.is_admin
      from public.users u
      where u.id = requested_user
    ),
    false
  );
$$;

create table public.journals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  name text not null,
  base_currency public.base_currency_t not null default 'INR',
  market_type public.market_type_t not null,
  trading_style public.trading_style_t not null,
  starting_capital numeric(18, 2) not null default 0,
  default_broker text,
  is_archived boolean not null default false,
  deleted_at timestamptz,
  recover_until timestamptz generated always as (deleted_at + interval '30 days') stored,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create unique index journals_user_name_active_idx
  on public.journals (user_id, lower(name))
  where deleted_at is null;

create table public.strategies (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  journal_id uuid references public.journals (id) on delete cascade,
  name text not null,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.rule_books (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  journal_id uuid references public.journals (id) on delete cascade,
  title text not null,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.daily_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  journal_id uuid references public.journals (id) on delete cascade,
  review_date date not null,
  discipline_score integer check (discipline_score between 0 and 100),
  notes text,
  tomorrow_focus text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, journal_id, review_date)
);

create table public.imports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  journal_id uuid references public.journals (id) on delete set null,
  source public.import_source_t not null,
  file_name text not null,
  file_path text,
  status text not null default 'pending',
  total_rows integer not null default 0,
  imported_rows integer not null default 0,
  duplicate_rows integer not null default 0,
  skipped_rows integer not null default 0,
  notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.trades (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  journal_id uuid not null references public.journals (id) on delete cascade,
  import_id uuid references public.imports (id) on delete set null,
  strategy_id uuid references public.strategies (id) on delete set null,
  trade_date date not null,
  exchange text,
  segment text,
  symbol text not null,
  direction public.trade_direction_t not null,
  entry_price numeric(18, 6) not null,
  exit_price numeric(18, 6),
  quantity numeric(18, 4) not null,
  entry_time timestamptz,
  exit_time timestamptz,
  trade_status public.trade_status_t not null default 'closed',
  stop_loss numeric(18, 6),
  target numeric(18, 6),
  risk_amount numeric(18, 2),
  strategy_name text,
  trade_notes text,
  exit_reason text,
  lessons_learned text,
  screenshots jsonb not null default '[]'::jsonb,
  tradingview_links jsonb not null default '[]'::jsonb,
  brokerage numeric(18, 2) not null default 0,
  stt numeric(18, 2) not null default 0,
  gst numeric(18, 2) not null default 0,
  exchange_charges numeric(18, 2) not null default 0,
  stamp_duty numeric(18, 2) not null default 0,
  sebi_charges numeric(18, 2) not null default 0,
  broker_order_id text,
  dedupe_key text,
  deleted_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index trades_user_trade_date_idx on public.trades (user_id, trade_date desc);
create index trades_journal_symbol_idx on public.trades (journal_id, symbol);
create unique index trades_dedupe_key_idx
  on public.trades (journal_id, dedupe_key)
  where dedupe_key is not null and deleted_at is null;

create table public.trade_tags (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  trade_id uuid not null references public.trades (id) on delete cascade,
  tag text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create unique index trade_tags_trade_tag_idx
  on public.trade_tags (trade_id, lower(tag));

create table public.import_logs (
  id uuid primary key default gen_random_uuid(),
  import_id uuid not null references public.imports (id) on delete cascade,
  user_id uuid not null references public.users (id) on delete cascade,
  row_number integer,
  severity text not null default 'info',
  message text not null,
  raw_payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create table public.rule_violations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  journal_id uuid references public.journals (id) on delete set null,
  trade_id uuid references public.trades (id) on delete set null,
  rule_book_id uuid references public.rule_books (id) on delete set null,
  violation_date date not null,
  title text not null,
  severity text not null default 'medium',
  notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  journal_id uuid references public.journals (id) on delete set null,
  report_type text not null,
  format public.report_format_t not null,
  filters jsonb not null default '{}'::jsonb,
  file_path text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users (id) on delete set null,
  name text,
  email text,
  rating integer check (rating between 1 and 5),
  message text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create table public.seo_pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  meta_title text,
  meta_description text,
  content jsonb not null default '{}'::jsonb,
  status public.content_status_t not null default 'draft',
  author_id uuid references public.users (id) on delete set null,
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.blogs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text,
  cover_image_url text,
  content jsonb not null default '{}'::jsonb,
  tags jsonb not null default '[]'::jsonb,
  status public.content_status_t not null default 'draft',
  author_id uuid references public.users (id) on delete set null,
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.templates (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  content jsonb not null default '{}'::jsonb,
  status public.content_status_t not null default 'draft',
  author_id uuid references public.users (id) on delete set null,
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger users_set_updated_at
before update on public.users
for each row execute function public.set_updated_at();

create trigger journals_set_updated_at
before update on public.journals
for each row execute function public.set_updated_at();

create trigger strategies_set_updated_at
before update on public.strategies
for each row execute function public.set_updated_at();

create trigger rule_books_set_updated_at
before update on public.rule_books
for each row execute function public.set_updated_at();

create trigger daily_reviews_set_updated_at
before update on public.daily_reviews
for each row execute function public.set_updated_at();

create trigger imports_set_updated_at
before update on public.imports
for each row execute function public.set_updated_at();

create trigger trades_set_updated_at
before update on public.trades
for each row execute function public.set_updated_at();

create trigger rule_violations_set_updated_at
before update on public.rule_violations
for each row execute function public.set_updated_at();

create trigger reports_set_updated_at
before update on public.reports
for each row execute function public.set_updated_at();

create trigger seo_pages_set_updated_at
before update on public.seo_pages
for each row execute function public.set_updated_at();

create trigger blogs_set_updated_at
before update on public.blogs
for each row execute function public.set_updated_at();

create trigger templates_set_updated_at
before update on public.templates
for each row execute function public.set_updated_at();

alter table public.users enable row level security;
alter table public.journals enable row level security;
alter table public.strategies enable row level security;
alter table public.rule_books enable row level security;
alter table public.daily_reviews enable row level security;
alter table public.imports enable row level security;
alter table public.trades enable row level security;
alter table public.trade_tags enable row level security;
alter table public.import_logs enable row level security;
alter table public.rule_violations enable row level security;
alter table public.reports enable row level security;
alter table public.feedback enable row level security;
alter table public.seo_pages enable row level security;
alter table public.blogs enable row level security;
alter table public.templates enable row level security;

create policy "users can read own profile or admin"
on public.users
for select
using (auth.uid() = id or public.is_admin());

create policy "users can update own profile or admin"
on public.users
for update
using (auth.uid() = id or public.is_admin())
with check (auth.uid() = id or public.is_admin());

create policy "users bootstrap own profile"
on public.users
for insert
with check (auth.uid() = id or public.is_admin());

create policy "users can manage own journals"
on public.journals
for all
using (auth.uid() = user_id or public.is_admin())
with check (auth.uid() = user_id or public.is_admin());

create policy "users can manage own strategies"
on public.strategies
for all
using (auth.uid() = user_id or public.is_admin())
with check (auth.uid() = user_id or public.is_admin());

create policy "users can manage own rule books"
on public.rule_books
for all
using (auth.uid() = user_id or public.is_admin())
with check (auth.uid() = user_id or public.is_admin());

create policy "users can manage own daily reviews"
on public.daily_reviews
for all
using (auth.uid() = user_id or public.is_admin())
with check (auth.uid() = user_id or public.is_admin());

create policy "users can manage own imports"
on public.imports
for all
using (auth.uid() = user_id or public.is_admin())
with check (auth.uid() = user_id or public.is_admin());

create policy "users can manage own trades"
on public.trades
for all
using (auth.uid() = user_id or public.is_admin())
with check (auth.uid() = user_id or public.is_admin());

create policy "users can manage own trade tags"
on public.trade_tags
for all
using (auth.uid() = user_id or public.is_admin())
with check (auth.uid() = user_id or public.is_admin());

create policy "users can manage own import logs"
on public.import_logs
for all
using (auth.uid() = user_id or public.is_admin())
with check (auth.uid() = user_id or public.is_admin());

create policy "users can manage own rule violations"
on public.rule_violations
for all
using (auth.uid() = user_id or public.is_admin())
with check (auth.uid() = user_id or public.is_admin());

create policy "users can manage own reports"
on public.reports
for all
using (auth.uid() = user_id or public.is_admin())
with check (auth.uid() = user_id or public.is_admin());

create policy "authenticated users can submit feedback"
on public.feedback
for insert
with check (auth.uid() = user_id or user_id is null);

create policy "admin can read feedback"
on public.feedback
for select
using (public.is_admin());

create policy "admin can manage seo pages"
on public.seo_pages
for all
using (public.is_admin())
with check (public.is_admin());

create policy "public can read published seo pages"
on public.seo_pages
for select
using (status = 'published' or public.is_admin());

create policy "admin can manage blogs"
on public.blogs
for all
using (public.is_admin())
with check (public.is_admin());

create policy "public can read published blogs"
on public.blogs
for select
using (status = 'published' or public.is_admin());

create policy "admin can manage templates"
on public.templates
for all
using (public.is_admin())
with check (public.is_admin());

create policy "public can read published templates"
on public.templates
for select
using (status = 'published' or public.is_admin());
