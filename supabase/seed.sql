-- Hyderabad Seed Data for Annadaan MVP
-- Areas: Madhapur, Banjara Hills, Secunderabad, Kukatpally, Gachibowli
-- Note: In production Supabase, profiles.id references auth.users(id).
-- Create auth users via Supabase Dashboard or CLI first, then replace UUIDs if needed.

-- Example seed donations assuming demo profile UUIDs exist:
-- 11111111-1111-1111-1111-111111111101 -> Sri Sai Function Hall (Madhapur)
-- 11111111-1111-1111-1111-111111111102 -> Jubilee Spice Caterers (Banjara Hills)
-- 22222222-2222-2222-2222-222222222201 -> Ashrayam Shelter (Secunderabad)
-- 22222222-2222-2222-2222-222222222202 -> Sneha Orphanage (Kukatpally)
-- 33333333-3333-3333-3333-333333333301 -> Karthik Reddy (Volunteer, Gachibowli)

insert into public.donations (
  id, donor_id, event_type, event_name, address, area, lat, lng, contact_person,
  items, approx_meals, approx_kg, cooked_at, safe_until, packaging_available,
  freshness_confirmed, status
) values
(
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1',
  '11111111-1111-1111-1111-111111111101',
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
  'posted'
),
(
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa2',
  '11111111-1111-1111-1111-111111111102',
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
  now() + interval '2 hours',
  true,
  true,
  'claimed'
)
on conflict (id) do nothing;
