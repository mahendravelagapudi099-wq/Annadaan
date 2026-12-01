# Implementation Plan: Annadaan MVP (`annadaan_mvp_20261201`)

## Phase 1: Project Scaffolding, Design System & PWA Foundation
- [ ] Task: Scaffold Next.js (App Router) + TypeScript + Tailwind CSS + Vitest + `lucide-react` + `leaflet`
  - [ ] Initialize Next.js project with strict TypeScript, Tailwind CSS, and ESLint
  - [ ] Configure Google Fonts (`Poppins`, `Inter`, `Noto Sans Telugu`, `Noto Sans Devanagari`) and design tokens (light/dark mode)
  - [ ] Configure PWA (`manifest.json`, service worker registration, offline fallback)
- [ ] Task: Build i18n dictionary (`en`, `te`, `hi`) & shared UI components (TDD)
  - [ ] Write unit tests for i18n translations, `CountdownTimer`, `StatusBadge`, `StepProgress`, and `DonationCard`
  - [ ] Implement `Button`, `Card`, `StatusBadge`, `CountdownTimer`, `Modal`, `Toast`, `EmptyState`, `Skeleton`, `LanguageSwitcher`, `BottomNav`, `MapView`, `DonationCard`, `StepProgress`
- [ ] Task: Phase Verification & Checkpoint (Refer to workflow.md)

## Phase 2: Supabase Schema, RLS, Auto-Expiry & Seed Data
- [ ] Task: Create Supabase SQL migrations & RLS policies
  - [ ] Write `supabase/migrations/0001_initial_schema.sql` (`profiles`, `donations`, `donation_items`, `pickups`, `notifications`, `feedback`)
  - [ ] Add RLS policies ensuring role-based access and phone number masking until `claimed`
  - [ ] Add SQL auto-expiry function + `pg_cron` schedule comment and read-time expiry helper in TypeScript
- [ ] Task: Create Hyderabad seed data & data access layer (TDD)
  - [ ] Write `supabase/seed.sql` with Madhapur, Banjara Hills, Secunderabad, Kukatpally, Gachibowli data
  - [ ] Write unit tests for distance calculation (Haversine), expiry logic, and demo/Supabase repository layer
  - [ ] Implement typed Supabase client, demo/local fallback store, and `.env.example`
- [ ] Task: Phase Verification & Checkpoint (Refer to workflow.md)

## Phase 3: Public Landing Page & Auth / Onboarding
- [ ] Task: Build Public Landing Page (`/`)
  - [ ] Hero ("Don't waste food. Feed someone."), dual role CTAs, animated live impact counters, 3-step How it Works, food safety trust section, footer `LanguageSwitcher`, logged-in redirect
- [ ] Task: Build Phone OTP Auth & First-Login Onboarding (`/login`, `/onboarding`)
  - [ ] 6-digit OTP flow with 30s resend timer + Dev/Demo quick-login role switcher
  - [ ] Role selection + profile form (Leaflet map pin, area, optional FSSAI/reg number) + Pending Verification gate
- [ ] Task: Phase Verification & Checkpoint (Refer to workflow.md)

## Phase 4: Donor & Receiver Core Flows
- [ ] Task: Build Donor Dashboard (`/donor`) & 4-Step Post Donation (`/donor/post`)
  - [ ] Donor Dashboard with CTA, stats, Active/Past tabs, Realtime updates, empty state
  - [ ] 4-step Post Donation form with `StepProgress`, local draft persistence, approx. meals calculation, +4h safe-until default, freshness checkbox, food safety notice, 10km receiver alert
- [ ] Task: Build Donation Detail (`/donations/[id]`)
  - [ ] Status timeline, `<1h` red `CountdownTimer`, Leaflet map, post-claim phone reveal, role-based actions (cancel/edit, claim, accept pickup)
- [ ] Task: Build Receiver Dashboard: Available Food (`/receiver`)
  - [ ] List/Map toggle, nearest + soonest-to-expire sorting, filters (distance, veg/non-veg, min qty), "Claimed by me" tab, live toast & claim confirmation modal
- [ ] Task: Phase Verification & Checkpoint (Refer to workflow.md)

## Phase 5: Volunteer, Feedback, Notifications, Impact, Profile, Admin & Docs
- [ ] Task: Build Volunteer Pickups (`/volunteer`) & Active Pickup (`/volunteer/pickup/[id]`)
  - [ ] Available pickups list (distance, pickup/drop-off, time left), "My pickups" tab, atomic accept (`volunteer_assigned`)
  - [ ] 5-step Active Pickup flow (Google Maps link, food quality checklist + optional photo, single large CTA, food safety notice)
- [ ] Task: Build Delivery Confirmation (`/donations/[id]/confirm`), Notifications (`/notifications`), History & Impact (`/impact`), Profile (`/profile`), and Admin Panel (`/admin`)
  - [ ] Delivery confirmation + people fed + rating/note -> `completed`
  - [ ] In-app Notifications (unread badges, mark all read) + `wa.me` WhatsApp share helper
  - [ ] History & Impact table + monthly bar chart; Profile & Settings; Admin verification queue & all donations monitor
- [ ] Task: Write `README.md` (setup steps + "What to Build Next") & Final Verification
  - [ ] Run full test suite, `tsc --noEmit`, and `npm run build`
- [ ] Task: Phase Verification & Checkpoint (Refer to workflow.md)
