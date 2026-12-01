# Specification: Annadaan MVP (`annadaan_mvp_20261201`)

## Overview
Build the first version (MVP) of **Annadaan**, a mobile-first Progressive Web App (PWA) for Hyderabad, India, connecting surplus food donors (caterers, function halls, restaurants, event hosts) with verified NGOs, orphanages, and shelters, coordinated by volunteer pickup drivers.

## Technical Architecture
- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS (light/dark mode), `lucide-react`, PWA manifest + service worker.
- **Backend:** Supabase (Phone OTP Auth + Dev/Demo role switcher for testing, PostgreSQL, Realtime, Row-Level Security).
- **Maps:** Leaflet + OpenStreetMap (zero API key).
- **i18n:** English (`en`), Telugu (`te`), Hindi (`hi`) with header/footer `LanguageSwitcher`.
- **Notifications (v1):** In-app notification center + WhatsApp (`wa.me`) deep links.

## Functional Requirements
1. **User Roles:** `donor`, `receiver`, `volunteer`, `admin`. Receivers and volunteers require admin verification ("Pending verification" state until approved).
2. **Donation Lifecycle:** `posted -> claimed -> volunteer_assigned -> picked_up -> delivered -> completed` (+ `expired`, `cancelled`). Auto-expiry via both SQL scheduled function and read-time expiry check.
3. **Privacy & Safety:** Donor/receiver phone numbers are masked until a donation is claimed. Food safety notice displayed on Post Donation and Active Pickup screens.
4. **13 Pages:**
   - Landing page (public, animated impact counters, 3-step How it Works, safety trust section, footer language switcher, role CTA -> signup with preselected role, logged-in redirect).
   - Login / Signup (6-digit Phone OTP, 30s resend timer, dev/demo quick-login switcher, first-login role selection & profile with Leaflet map pin + optional FSSAI/reg number).
   - Donor Dashboard (Post surplus food CTA, stats, Active/Past tabs, Realtime updates, empty state).
   - Post Donation (4-step form with `StepProgress`, local draft, approx. meals estimate, cooked time + 4h default safe-until, freshness checkbox, notifies verified receivers within configurable radius default 10 km).
   - Donation Detail (role-adaptive actions, status timeline, `<1h` red `CountdownTimer`, Leaflet map, post-claim phone reveal).
   - Receiver Dashboard: Available Food (List/Map toggle, nearest + soonest-to-expire sort, distance/veg/min-qty filters, "Claimed by me" tab, live toast + claim modal).
   - Volunteer Dashboard: Pickups (claimed donations with distance, pickup/drop-off addresses, time remaining, "My pickups" tab).
   - Active Pickup (5-step flow with Google Maps link, food quality checklist + optional photo, single large action CTA).
   - Delivery Confirmation & Feedback (receipt confirmation, people fed count, optional rating/note -> `completed`).
   - Notifications (in-app list with unread badges, mark all read, `wa.me` share).
   - History & Impact (per-user table, summary metrics, monthly bar chart).
   - Profile & Settings (edit profile, language, notification radius, volunteer availability toggle, logout).
   - Admin Panel (desktop-friendly verification queue approve/reject with reason, all donations table with filters, stats, expired flag).
5. **Seed Data:** Sample Hyderabad data across Madhapur, Banjara Hills, Secunderabad, Kukatpally, Gachibowli.

## Acceptance Criteria
- TypeScript compiles cleanly (`tsc --noEmit`), tests pass, production build succeeds (`npm run build`).
- All 13 pages, shared components, Supabase migrations + `seed.sql`, `.env.example`, `README.md` (with setup steps and "What to Build Next") are complete and verified.

## Out of Scope (v1)
- Paid WhatsApp Business API, automated multi-stop route optimization, recurring donor schedules.
