-- Annadaan MVP Initial Schema
-- Hyderabad Surplus Food Rescue Platform

create extension if not exists "pgcrypto";

-- 1. Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  phone text not null unique,
  name text not null,
  organization_name text not null default '',
  role text not null check (role in ('donor', 'receiver', 'volunteer', 'admin')),
  verification_status text not null default 'pending' check (verification_status in ('pending', 'verified', 'rejected')),
  rejection_reason text,
  fssai_or_reg_number text,
  address text not null default '',
  area text not null default 'Madhapur',
  lat double precision not null default 17.4126,
  lng double precision not null default 78.4398,
  language text not null default 'en' check (language in ('en', 'te', 'hi')),
  notification_radius_km integer not null default 10,
  is_available boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. Donations
create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  donor_id uuid not null references public.profiles(id) on delete cascade,
  event_type text not null check (event_type in ('wedding', 'party', 'corporate', 'restaurant', 'other')),
  event_name text not null,
  address text not null,
  area text not null,
  lat double precision not null,
  lng double precision not null,
  contact_person text not null,
  items jsonb not null default '[]'::jsonb,
  approx_meals integer not null default 0,
  approx_kg numeric(8,2) not null default 0,
  cooked_at timestamptz not null,
  safe_until timestamptz not null,
  packaging_available boolean not null default true,
  freshness_confirmed boolean not null default false,
  status text not null default 'posted' check (
    status in ('posted', 'claimed', 'volunteer_assigned', 'picked_up', 'delivered', 'completed', 'expired', 'cancelled')
  ),
  claimed_by_id uuid references public.profiles(id),
  people_to_serve integer,
  volunteer_id uuid references public.profiles(id),
  picked_up_at timestamptz,
  delivered_at timestamptz,
  completed_at timestamptz,
  people_fed integer,
  rating integer check (rating between 1 and 5),
  feedback_note text,
  quality_checklist_done boolean not null default false,
  pickup_photo_url text,
  created_at timestamptz not null default now()
);

-- 3. Notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  donation_id uuid references public.donations(id) on delete cascade,
  type text not null check (
    type in ('new_donation', 'claimed', 'volunteer_assigned', 'picked_up', 'delivered', 'expiring_soon', 'verification')
  ),
  title text not null,
  body text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Indexes for fast geospatial & status queries
create index if not exists idx_donations_status_safe_until on public.donations(status, safe_until);
create index if not exists idx_donations_donor_id on public.donations(donor_id);
create index if not exists idx_notifications_user_unread on public.notifications(user_id, is_read);

-- 4. Auto-expire stale donations function
create or replace function public.expire_stale_donations()
returns integer
language plpgsql
security definer
as $$
declare
  affected integer;
begin
  update public.donations
  set status = 'expired'
  where status in ('posted', 'claimed')
    and safe_until <= now();
  get diagnostics affected = row_count;
  return affected;
end;
$$;

-- Optional pg_cron schedule (uncomment on Supabase Pro or when pg_cron is enabled):
-- select cron.schedule('annadaan-auto-expire', '*/5 * * * *', $$select public.expire_stale_donations();$$);

-- 5. Row-Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.donations enable row level security;
alter table public.notifications enable row level security;

-- Helper: check if current user is admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Profiles RLS: users read/update own profile; admins read/update all;
-- verified users can see org names/areas (phone numbers are gated via RPC after claim)
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id or public.is_admin());

-- Donations RLS
create policy "Donors insert own donations"
  on public.donations for insert
  with check (auth.uid() = donor_id);

create policy "Role-based donation visibility"
  on public.donations for select
  using (
    public.is_admin()
    or auth.uid() = donor_id
    or auth.uid() = claimed_by_id
    or auth.uid() = volunteer_id
    or (
      status = 'posted' and exists (
        select 1 from public.profiles p
        where p.id = auth.uid() and p.role = 'receiver' and p.verification_status = 'verified'
      )
    )
    or (
      status = 'claimed' and exists (
        select 1 from public.profiles p
        where p.id = auth.uid() and p.role = 'volunteer' and p.verification_status = 'verified'
      )
    )
  );

create policy "Participants and admins update donations"
  on public.donations for update
  using (
    public.is_admin()
    or auth.uid() = donor_id
    or auth.uid() = claimed_by_id
    or auth.uid() = volunteer_id
    or (
      status = 'posted' and exists (
        select 1 from public.profiles p
        where p.id = auth.uid() and p.role = 'receiver' and p.verification_status = 'verified'
      )
    )
    or (
      status = 'claimed' and exists (
        select 1 from public.profiles p
        where p.id = auth.uid() and p.role = 'volunteer' and p.verification_status = 'verified'
      )
    )
  );

-- Phone-number reveal RPC: only returns phone numbers AFTER claim or to owner/admin
create or replace function public.get_donation_contacts(p_donation_id uuid)
returns table (donor_phone text, receiver_phone text, volunteer_phone text)
language plpgsql
security definer
as $$
declare
  d public.donations%rowtype;
begin
  select * into d from public.donations where id = p_donation_id;
  if not found then
    return;
  end if;

  if public.is_admin()
     or auth.uid() = d.donor_id
     or (d.status in ('claimed', 'volunteer_assigned', 'picked_up', 'delivered', 'completed')
         and auth.uid() in (d.claimed_by_id, d.volunteer_id)) then
    return query
    select
      (select phone from public.profiles where id = d.donor_id),
      (select phone from public.profiles where id = d.claimed_by_id),
      (select phone from public.profiles where id = d.volunteer_id);
  end if;
end;
$$;

-- Notifications RLS
create policy "Users read own notifications"
  on public.notifications for select
  using (auth.uid() = user_id);

create policy "Users mark own notifications read"
  on public.notifications for update
  using (auth.uid() = user_id);

create policy "Authenticated users create notifications"
  on public.notifications for insert
  with check (auth.uid() is not null);

-- Enable Realtime
alter publication supabase_realtime add table public.donations;
alter publication supabase_realtime add table public.notifications;
