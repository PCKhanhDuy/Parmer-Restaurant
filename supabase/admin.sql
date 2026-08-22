-- ═══════════════════════════════════════════════════════════════════════════
--  Parmer Restaurants — staff access
--
--  Run AFTER schema.sql.
--
--  schema.sql deliberately gives the public no way to read the book. This file
--  adds the other half: a `staff` table, and policies that let a signed-in
--  member of staff read and work the book while the anon key still cannot.
-- ═══════════════════════════════════════════════════════════════════════════

create table if not exists public.staff (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text not null,
  name       text,
  role       text not null default 'floor'
               check (role in ('owner', 'manager', 'floor')),
  created_at timestamptz not null default now()
);

alter table public.staff enable row level security;

-- Membership check used by every policy below.
--
-- SECURITY DEFINER matters here: a policy on `staff` that queried `staff`
-- would recurse. This runs as the owner, so it reads the table directly.
create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.staff s where s.user_id = auth.uid());
$$;

grant execute on function public.is_staff() to authenticated;

drop policy if exists "staff read own row" on public.staff;
create policy "staff read own row" on public.staff
  for select to authenticated
  using (user_id = auth.uid());

-- ── The book ───────────────────────────────────────────────────────────────

drop policy if exists "staff read reservations" on public.reservations;
create policy "staff read reservations" on public.reservations
  for select to authenticated
  using (public.is_staff());

drop policy if exists "staff update reservations" on public.reservations;
create policy "staff update reservations" on public.reservations
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ── Inbox ──────────────────────────────────────────────────────────────────

drop policy if exists "staff read enquiries" on public.enquiries;
create policy "staff read enquiries" on public.enquiries
  for select to authenticated
  using (public.is_staff());

drop policy if exists "staff update enquiries" on public.enquiries;
create policy "staff update enquiries" on public.enquiries
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ── Mailing list ───────────────────────────────────────────────────────────

drop policy if exists "staff read subscribers" on public.subscribers;
create policy "staff read subscribers" on public.subscribers
  for select to authenticated
  using (public.is_staff());

drop policy if exists "staff delete subscribers" on public.subscribers;
create policy "staff delete subscribers" on public.subscribers
  for delete to authenticated
  using (public.is_staff());

-- ── Menu, when you are ready to edit it from the admin ─────────────────────

drop policy if exists "staff write menu items" on public.menu_items;
create policy "staff write menu items" on public.menu_items
  for all to authenticated
  using (public.is_staff())
  with check (public.is_staff());

drop policy if exists "staff write menu categories" on public.menu_categories;
create policy "staff write menu categories" on public.menu_categories
  for all to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ── Service summary ────────────────────────────────────────────────────────
--  One round trip for the dashboard instead of four.

create or replace function public.service_summary(p_from date, p_to date)
returns table (
  date        date,
  covers      int,
  bookings    int,
  pending     int,
  confirmed   int,
  cancelled   int
)
language sql
stable
security invoker
as $$
  select r.date,
         coalesce(sum(r.party_size) filter (where r.status in ('pending','confirmed','seated')), 0)::int,
         count(*) filter (where r.status <> 'cancelled')::int,
         count(*) filter (where r.status = 'pending')::int,
         count(*) filter (where r.status = 'confirmed')::int,
         count(*) filter (where r.status = 'cancelled')::int
  from public.reservations r
  where r.date between p_from and p_to
  group by r.date
  order by r.date;
$$;

grant execute on function public.service_summary(date, date) to authenticated;

-- ── Adding your first member of staff ──────────────────────────────────────
--
--  1. Authentication → Users → Add user, in the Supabase dashboard.
--  2. Copy the new user's UUID.
--  3. Run, with your own values:
--
--       insert into public.staff (user_id, email, name, role)
--       values ('00000000-0000-0000-0000-000000000000',
--               'vy@parmer.restaurant', 'Vy Nguyễn', 'manager');
--
--  Anyone who can sign in but is NOT in `staff` sees nothing: every policy
--  above is gated on is_staff(), so the account is inert rather than trusted.
