-- ═══════════════════════════════════════════════════════════════════════════
--  Parmer Restaurants — Supabase schema
--
--  Run this once in the Supabase SQL editor, then put the project URL and
--  anon key in .env. src/lib/api.js switches from bundled data to these
--  tables automatically; no component code changes.
-- ═══════════════════════════════════════════════════════════════════════════

create extension if not exists "pgcrypto";

-- ── Menu ───────────────────────────────────────────────────────────────────

create table if not exists public.menu_categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  kicker      text,
  description text,
  sort_order  int  not null default 0,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists public.menu_items (
  id           uuid primary key default gen_random_uuid(),
  category_id  uuid not null references public.menu_categories (id) on delete cascade,
  name         text not null,
  description  text,
  price        integer not null default 0,   -- thousands of VND
  tags         text[] not null default '{}', -- signature | v | vg | gf | spicy
  image        text,
  sort_order   int not null default 0,
  is_available boolean not null default true,
  created_at   timestamptz not null default now()
);

create index if not exists menu_items_category_idx on public.menu_items (category_id, sort_order);

create table if not exists public.tasting_menus (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  courses       int  not null default 7,
  price         integer not null,
  pairing_price integer,
  duration      text,
  description   text,
  outline       text[] not null default '{}',
  is_active     boolean not null default true,
  created_at    timestamptz not null default now()
);

-- ── Bookings ───────────────────────────────────────────────────────────────

create table if not exists public.reservations (
  id              uuid primary key default gen_random_uuid(),
  reference       text not null unique,
  date            date not null,
  time            time not null,
  service         text not null check (service in ('lunch', 'dinner')),
  party_size      int  not null check (party_size between 1 and 40),
  seating         text not null default 'dining-room'
                    check (seating in ('dining-room', 'counter', 'cellar')),
  occasion        text,
  first_name      text not null,
  last_name       text not null,
  email           text not null,
  phone           text not null,
  notes           text,
  marketing_opt_in boolean not null default false,
  status          text not null default 'pending'
                    check (status in ('pending', 'confirmed', 'seated', 'cancelled', 'no-show')),
  created_at      timestamptz not null default now()
);

create index if not exists reservations_service_idx on public.reservations (date, time, status);
create index if not exists reservations_email_idx on public.reservations (email);

create table if not exists public.enquiries (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  subject    text,
  message    text not null,
  handled    boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.subscribers (
  id         uuid primary key default gen_random_uuid(),
  email      text not null unique,
  source     text,
  created_at timestamptz not null default now()
);

-- ── Row level security ─────────────────────────────────────────────────────
--  The public site reads the menu and writes bookings. It must never be able
--  to read anybody else's booking, so there is no select policy on the guest
--  tables — staff read them through the service role / an authenticated admin.

alter table public.menu_categories enable row level security;
alter table public.menu_items      enable row level security;
alter table public.tasting_menus   enable row level security;
alter table public.reservations    enable row level security;
alter table public.enquiries       enable row level security;
alter table public.subscribers     enable row level security;

drop policy if exists "menu is public" on public.menu_categories;
create policy "menu is public" on public.menu_categories
  for select using (is_active);

drop policy if exists "items are public" on public.menu_items;
create policy "items are public" on public.menu_items
  for select using (true);

drop policy if exists "tasting is public" on public.tasting_menus;
create policy "tasting is public" on public.tasting_menus
  for select using (is_active);

drop policy if exists "anyone may book" on public.reservations;
create policy "anyone may book" on public.reservations
  for insert with check (true);

-- The booking form counts covers per slot to show availability. It needs the
-- two columns that make that possible and nothing else, so availability is
-- served by a security-definer view rather than a select policy on the table.
create or replace view public.reservation_load
  with (security_invoker = false) as
  select date, time, sum(party_size)::int as covers
  from public.reservations
  where status in ('pending', 'confirmed')
  group by date, time;

grant select on public.reservation_load to anon, authenticated;

drop policy if exists "anyone may enquire" on public.enquiries;
create policy "anyone may enquire" on public.enquiries
  for insert with check (true);

drop policy if exists "anyone may subscribe" on public.subscribers;
create policy "anyone may subscribe" on public.subscribers
  for insert with check (true);

-- ── Seed ───────────────────────────────────────────────────────────────────
--  Mirrors src/data/menu.js so a fresh project looks identical to the demo.

insert into public.menu_categories (slug, name, kicker, description, sort_order)
values
  ('openings', 'Openings',      'Snacks & bread',    'Small things to eat with your hands while the room settles.', 1),
  ('raw',      'Raw & Cured',   'First plates',      'Cold, sharp, built to wake the palate up rather than fill it.', 2),
  ('sea',      'From the Sea',  'Second plates',     'Line-caught, never farmed, aged on the bone for two to five days.', 3),
  ('fire',     'From the Fire', 'Main plates',       'One hearth, charcoal only, lit at ten each morning.', 4),
  ('rice',     'Rice & Grains', 'To share',          'Every table gets rice — it is not a side dish here.', 5),
  ('sweet',    'Sweet',         'To finish',         'Pastry keeps its own hearth and its own opinions.', 6),
  ('cellar',   'The Cellar',    'Wine, by the glass','Three hundred and twenty labels, weighted towards growers.', 7)
on conflict (slug) do nothing;

insert into public.tasting_menus (name, courses, price, pairing_price, duration, description, outline)
select
  'Menu Parmer', 7, 2850, 1650, '2 hours 30',
  'One seating, one menu, rewritten each Tuesday against whatever came off the boats that morning.',
  array[
    'Four snacks, standing, at the counter',
    'Bread — cultured butter, smoked salt',
    'Raw fish, green mango, rice paddy herb',
    'Sea — the day''s catch, aged on the bone',
    'Garden — whatever peaked this week',
    'Fire — dry-aged beef or duck, three weeks hung',
    'Rice, cooked in its own crust',
    'Sweet — two plates and a pot of tea'
  ]
where not exists (select 1 from public.tasting_menus);

-- ── Managing a booking without exposing the book ───────────────────────────
--  `reservations` deliberately has no select policy. These two security-definer
--  functions are the only way a guest reaches their own row, and both demand
--  the reference AND the email that made it.

create or replace function public.lookup_reservation(p_reference text, p_email text)
returns table (
  reference   text,
  date        date,
  "time"      time,
  service     text,
  party_size  int,
  seating     text,
  occasion    text,
  first_name  text,
  status      text
)
language sql
security definer
set search_path = public
as $$
  select r.reference, r.date, r."time", r.service, r.party_size,
         r.seating, r.occasion, r.first_name, r.status
  from public.reservations r
  where upper(r.reference) = upper(p_reference)
    and lower(r.email) = lower(p_email)
  limit 1;
$$;

create or replace function public.cancel_reservation(p_reference text, p_email text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  hit int;
begin
  update public.reservations
     set status = 'cancelled'
   where upper(reference) = upper(p_reference)
     and lower(email) = lower(p_email)
     and status in ('pending', 'confirmed')
     and date >= current_date;
  get diagnostics hit = row_count;
  return hit > 0;
end;
$$;

revoke all on function public.lookup_reservation(text, text) from public;
revoke all on function public.cancel_reservation(text, text) from public;
grant execute on function public.lookup_reservation(text, text) to anon, authenticated;
grant execute on function public.cancel_reservation(text, text) to anon, authenticated;
