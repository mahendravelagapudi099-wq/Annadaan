-- Hyderabad Seed Data for Annadaan MVP
-- Areas: Madhapur, Banjara Hills, Secunderabad, Kukatpally, Gachibowli
-- Run after 0001_initial_schema.sql and 0002_full_mvp_backend.sql.
-- Note: profiles.id references auth.users(id). Create matching Auth users or run in local Supabase seed.

insert into public.donations (
  id, donor_id, donor_org_name, event_type, event_name, address, area, lat, lng, contact_person,
  items, approx_meals, approx_kg, cooked_at, safe_until, packaging_available,
  freshness_confirmed, status, claimed_by_name, claimed_by_address, claimed_by_lat, claimed_by_lng
) values
(
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1',
  '11111111-1111-1111-1111-111111111101',
  'Sri Sai Function Hall',
  'wedding',
  'Reddy Wedding Reception Lunch',
  'Plot 42, Hitech City Main Rd, Madhapur',
  'Madhapur',
  17.4483,
  78.3915,
  'Ramesh Goud',
  '[{"id":"i1","name":"Veg Dum Biryani","diet":"veg","quantity":25,"unit":"kg"},{"id":"i2","name":"Paneer Butter Masala & Naan","diet":"veg","quantity":60,"unit":"plates"}]'::jsonb,
  135,
  46.0,
  now() - interval '1 hour',
  now() + interval '3 hours',
  true,
  true,
  'posted',
  null,
  null,
  null,
  null
),
(
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa2',
  '11111111-1111-1111-1111-111111111102',
  'Banjara Spice Caterers',
  'corporate',
  'TechPark Annual Summit Dinner',
  'Road No 12, Banjara Hills',
  'Banjara Hills',
  17.4156,
  78.4347,
  'Ananya Sharma',
  '[{"id":"i3","name":"Chicken Biryani","diet":"non_veg","quantity":40,"unit":"packets"},{"id":"i4","name":"Dal Tadka & Rice","diet":"veg","quantity":35,"unit":"packets"}]'::jsonb,
  75,
  26.25,
  now() - interval '2 hours',
  now() + interval '45 minutes',
  true,
  true,
  'claimed',
  'Ashrayam Night Shelter',
  '14-2-88, MG Road, Secunderabad',
  17.4399,
  78.4983
)
on conflict (id) do nothing;
