-- Annadaan MVP Migration 0002: Atomic RPCs, Triggers, Safe Display Fields, Storage & Public Impact Stats

-- 1. Non-PII display fields on donations (so receivers/volunteers don't need direct SELECT on other users' profiles; phone numbers stay locked in get_donation_contacts)
alter table public.donations
  add column if not exists donor_org_name text not null default '',
  add column if not exists claimed_by_name text,
  add column if not exists claimed_by_address text,
  add column if not exists claimed_by_lat double precision,
  add column if not exists claimed_by_lng double precision,
  add column if not exists volunteer_name text;

-- 2. Haversine distance helper (km)
create or replace function public.haversine_km(
  lat1 double precision,
  lng1 double precision,
  lat2 double precision,
  lng2 double precision
)
returns double precision
language sql
immutable
as $$
  select round((
    2 * 6371 * asin(
      sqrt(
        power(sin(radians(lat2 - lat1) / 2), 2) +
        cos(radians(lat1)) * cos(radians(lat2)) *
        power(sin(radians(lng2 - lng1) / 2), 2)
      )
    )
  )::numeric, 1)::double precision;
$$;

-- 3. Populate donor_org_name on insert & notify nearby verified receivers
create or replace function public.handle_donation_before_insert()
returns trigger
language plpgsql
security definer
as $$
declare
  v_org text;
begin
  select coalesce(nullif(organization_name, ''), name)
  into v_org
  from public.profiles
  where id = new.donor_id;

  if new.donor_org_name = '' then
    new.donor_org_name := coalesce(v_org, new.contact_person);
  end if;
  return new;
end;
$$;

drop trigger if exists trg_donation_before_insert on public.donations;
create trigger trg_donation_before_insert
  before insert on public.donations
  for each row execute function public.handle_donation_before_insert();

create or replace function public.notify_nearby_receivers()
returns trigger
language plpgsql
security definer
as $$
begin
  insert into public.notifications (user_id, donation_id, type, title, body)
  select
    p.id,
    new.id,
    'new_donation',
    format('New food in %s (%s km)', new.area, public.haversine_km(new.lat, new.lng, p.lat, p.lng)),
    format('%s posted ~%s meals.', new.donor_org_name, new.approx_meals)
  from public.profiles p
  where p.role = 'receiver'
    and p.verification_status = 'verified'
    and public.haversine_km(new.lat, new.lng, p.lat, p.lng) <= coalesce(p.notification_radius_km, 10);

  return new;
end;
$$;

drop trigger if exists trg_notify_nearby_receivers on public.donations;
create trigger trg_notify_nearby_receivers
  after insert on public.donations
  for each row execute function public.notify_nearby_receivers();

-- 4. Atomic Claim RPC (prevents race conditions between two NGOs)
create or replace function public.claim_donation(
  p_donation_id uuid,
  p_people_to_serve integer
)
returns boolean
language plpgsql
security definer
as $$
declare
  v_receiver public.profiles%rowtype;
  v_donation public.donations%rowtype;
  v_org text;
begin
  select * into v_receiver from public.profiles where id = auth.uid();
  if not found or v_receiver.role <> 'receiver' or v_receiver.verification_status <> 'verified' then
    return false;
  end if;

  v_org := coalesce(nullif(v_receiver.organization_name, ''), v_receiver.name);

  update public.donations
  set
    status = 'claimed',
    claimed_by_id = v_receiver.id,
    claimed_by_name = v_org,
    claimed_by_address = v_receiver.address,
    claimed_by_lat = v_receiver.lat,
    claimed_by_lng = v_receiver.lng,
    people_to_serve = greatest(1, coalesce(p_people_to_serve, approx_meals))
  where id = p_donation_id
    and status = 'posted'
    and safe_until > now()
  returning * into v_donation;

  if not found then
    return false;
  end if;

  -- Notify donor
  insert into public.notifications (user_id, donation_id, type, title, body)
  values (
    v_donation.donor_id,
    v_donation.id,
    'claimed',
    'Food claimed!',
    format('%s claimed %s.', v_org, v_donation.event_name)
  );

  -- Notify available verified volunteers
  insert into public.notifications (user_id, donation_id, type, title, body)
  select
    p.id,
    v_donation.id,
    'claimed',
    format('Pickup needed in %s', v_donation.area),
    format('Deliver ~%s meals to %s.', v_donation.approx_meals, v_org)
  from public.profiles p
  where p.role = 'volunteer'
    and p.verification_status = 'verified'
    and p.is_available = true;

  return true;
end;
$$;

-- 5. Atomic Accept Pickup RPC (prevents two volunteers taking same pickup)
create or replace function public.accept_pickup(p_donation_id uuid)
returns boolean
language plpgsql
security definer
as $$
declare
  v_vol public.profiles%rowtype;
  v_donation public.donations%rowtype;
begin
  select * into v_vol from public.profiles where id = auth.uid();
  if not found or v_vol.role <> 'volunteer' or v_vol.verification_status <> 'verified' then
    return false;
  end if;

  update public.donations
  set
    status = 'volunteer_assigned',
    volunteer_id = v_vol.id,
    volunteer_name = v_vol.name
  where id = p_donation_id
    and status = 'claimed'
    and safe_until > now()
  returning * into v_donation;

  if not found then
    return false;
  end if;

  insert into public.notifications (user_id, donation_id, type, title, body)
  values (
    v_donation.donor_id,
    v_donation.id,
    'volunteer_assigned',
    'Volunteer assigned',
    format('%s is heading to pick up %s.', v_vol.name, v_donation.event_name)
  );

  if v_donation.claimed_by_id is not null then
    insert into public.notifications (user_id, donation_id, type, title, body)
    values (
      v_donation.claimed_by_id,
      v_donation.id,
      'volunteer_assigned',
      'Volunteer on the way',
      format('%s accepted your pickup.', v_vol.name)
    );
  end if;

  return true;
end;
$$;

-- 6. Status-change notifications (picked_up / delivered) & verification notifications
create or replace function public.notify_on_status_change()
returns trigger
language plpgsql
security definer
as $$
begin
  if new.status is distinct from old.status then
    if new.status = 'picked_up' and new.claimed_by_id is not null then
      insert into public.notifications (user_id, donation_id, type, title, body)
      values (
        new.claimed_by_id,
        new.id,
        'picked_up',
        'Food picked up',
        format('Volunteer is heading to %s.', coalesce(new.claimed_by_name, 'your shelter'))
      );
    elsif new.status = 'delivered' then
      if new.claimed_by_id is not null then
        insert into public.notifications (user_id, donation_id, type, title, body)
        values (
          new.claimed_by_id,
          new.id,
          'delivered',
          'Food delivered! Please confirm',
          format('Confirm receipt and enter people fed for %s.', new.event_name)
        );
      end if;
      insert into public.notifications (user_id, donation_id, type, title, body)
      values (
        new.donor_id,
        new.id,
        'delivered',
        'Food delivered safely',
        format('%s reached %s.', new.event_name, coalesce(new.claimed_by_name, 'receiver'))
      );
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_notify_status_change on public.donations;
create trigger trg_notify_status_change
  after update of status on public.donations
  for each row execute function public.notify_on_status_change();

create or replace function public.notify_on_verification()
returns trigger
language plpgsql
security definer
as $$
begin
  if new.verification_status is distinct from old.verification_status
     and new.verification_status in ('verified', 'rejected') then
    insert into public.notifications (user_id, type, title, body)
    values (
      new.id,
      'verification',
      case when new.verification_status = 'verified' then 'Account verified!' else 'Verification update' end,
      case when new.verification_status = 'verified'
        then 'Your Annadaan account is approved. You can now claim or deliver food.'
        else format('Verification rejected: %s', coalesce(new.rejection_reason, 'Please update your details.'))
      end
    );
  end if;
  return new;
end;
$$;

drop trigger if exists trg_notify_verification on public.profiles;
create trigger trg_notify_verification
  after update of verification_status on public.profiles
  for each row execute function public.notify_on_verification();

-- 7. Public aggregate stats RPC (safe for unauthenticated landing page — zero PII)
create or replace function public.get_public_impact_stats()
returns jsonb
language sql
stable
security definer
as $$
  select jsonb_build_object(
    'meals_saved', coalesce((select sum(coalesce(people_fed, approx_meals)) from public.donations where status = 'completed'), 0),
    'donations_completed', (select count(*) from public.donations where status = 'completed'),
    'partners_joined', (select count(*) from public.profiles where role in ('receiver', 'volunteer') and verification_status = 'verified')
  );
$$;

grant execute on function public.get_public_impact_stats() to anon, authenticated;
grant execute on function public.claim_donation(uuid, integer) to authenticated;
grant execute on function public.accept_pickup(uuid) to authenticated;
grant execute on function public.get_donation_contacts(uuid) to authenticated;

-- 8. Storage bucket for volunteer pickup photos
insert into storage.buckets (id, name, public)
values ('pickup-photos', 'pickup-photos', true)
on conflict (id) do nothing;

create policy "Authenticated users upload pickup photos"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'pickup-photos');

create policy "Public read pickup photos"
  on storage.objects for select
  using (bucket_id = 'pickup-photos');
