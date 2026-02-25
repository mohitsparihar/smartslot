-- SmartSlot multi-tenant schema + RLS
create extension if not exists "pgcrypto";

create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  phone text not null,
  address text,
  created_at timestamptz not null default now()
);

create table if not exists public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  business_id uuid not null references public.businesses (id) on delete cascade,
  role text not null default 'owner' check (role in ('owner', 'staff')),
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  name text not null,
  duration_minutes integer not null,
  price numeric(10,2) not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  service_id uuid not null references public.services (id) on delete restrict,
  customer_name text not null,
  customer_phone text not null,
  booking_date date not null,
  booking_time time not null,
  status text not null default 'booked' check (status in ('booked', 'cancelled', 'completed')),
  created_at timestamptz not null default now()
);

create unique index if not exists uniq_business_booking_slot
  on public.bookings (business_id, booking_date, booking_time)
  where status = 'booked';

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  name text not null,
  phone text not null,
  total_visits integer not null default 0,
  created_at timestamptz not null default now(),
  unique (business_id, phone)
);

alter table public.businesses enable row level security;
alter table public.users enable row level security;
alter table public.services enable row level security;
alter table public.bookings enable row level security;
alter table public.customers enable row level security;

create or replace function public.current_business_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select business_id from public.users where id = auth.uid();
$$;

-- Tenant-isolated policies
create policy "tenant read businesses" on public.businesses
for select using (id = public.current_business_id());
create policy "tenant update businesses" on public.businesses
for update using (id = public.current_business_id());

create policy "tenant read users" on public.users
for select using (business_id = public.current_business_id());
create policy "tenant write users" on public.users
for all using (business_id = public.current_business_id()) with check (business_id = public.current_business_id());

create policy "tenant services" on public.services
for all using (business_id = public.current_business_id()) with check (business_id = public.current_business_id());

create policy "tenant bookings" on public.bookings
for all using (business_id = public.current_business_id()) with check (business_id = public.current_business_id());

create policy "tenant customers" on public.customers
for all using (business_id = public.current_business_id()) with check (business_id = public.current_business_id());

-- Public controlled booking insertion
create policy "public create booking" on public.bookings
for insert to anon
with check (
  exists (
    select 1 from public.businesses b
    where b.id = business_id
  )
  and status = 'booked'
);

-- Seed data
insert into public.businesses (id, name, slug, phone, address)
values
  ('11111111-1111-1111-1111-111111111111', 'Demo Salon', 'demo-salon', '+15550001111', '123 Main St')
on conflict (id) do nothing;

insert into public.services (business_id, name, duration_minutes, price, is_active)
values
  ('11111111-1111-1111-1111-111111111111', 'Haircut', 45, 25.00, true),
  ('11111111-1111-1111-1111-111111111111', 'Color', 90, 60.00, true),
  ('11111111-1111-1111-1111-111111111111', 'Beard Trim', 20, 15.00, true)
on conflict do nothing;
