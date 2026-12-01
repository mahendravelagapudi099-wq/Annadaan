# Annadaan — Hyderabad Surplus Food Rescue (MVP)

**Don't waste food. Feed someone.**

Annadaan is a mobile-first Progressive Web App (PWA) for Hyderabad, India, connecting surplus food donors (caterers, function halls, restaurants, event hosts) with verified NGOs, orphanages, and shelters, coordinated by volunteer pickup drivers.

## Tech Stack
- **Frontend & PWA:** Next.js (App Router), TypeScript, Tailwind CSS, `lucide-react`, `motion`, Web App Manifest + Service Worker
- **Backend & Auth:** Supabase (Phone OTP Auth, PostgreSQL, Realtime, Row-Level Security) + built-in Demo Mode for instant testing
- **Maps:** Leaflet + OpenStreetMap (free, no API key)
- **i18n:** English (`en`), Telugu (`te`), Hindi (`hi`)
- **Notifications (v1):** In-app notification center + WhatsApp (`wa.me`) deep links

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment (optional for Demo Mode):**
   Copy `.env.example` to `.env.local` and add your Supabase credentials:
   ```bash
   cp .env.example .env.local
   ```
   > If Supabase env vars are left unset, Annadaan runs in **Demo Mode** with pre-seeded Hyderabad data (Madhapur, Banjara Hills, Secunderabad, Kukatpally, Gachibowli) and quick-login buttons for all 4 roles.

3. **Apply Supabase Schema & Seed Data (for production Supabase):**
   Run `supabase/migrations/0001_initial_schema.sql`, `supabase/migrations/0002_full_mvp_backend.sql`, and `supabase/seed.sql` in the Supabase SQL Editor (or via `supabase db push`).
   This enables:
   - Row-Level Security + post-claim phone reveal (`get_donation_contacts`)
   - Atomic `claim_donation` and `accept_pickup` Postgres RPCs
   - Automatic nearby receiver & status-change notification triggers
   - Public impact aggregate stats (`/api/impact`) and auto-expiry cron (`/api/cron/expire` via `vercel.json`)
   - `pickup-photos` Supabase Storage bucket for volunteer quality checks

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

5. **Run tests & production build:**
   ```bash
   npm test
   npm run typecheck
   npm run build
   ```

## What to Build Next (Post-MVP Roadmap)
1. **WhatsApp Business API Integration:** Automated template alerts to nearby verified NGOs and volunteers when food is posted or claimed.
2. **Route Optimization:** Multi-stop volunteer pickup/drop-off routing and live ETA tracking.
3. **Donor & Volunteer Ratings:** Two-way trust scores and verified hygiene badges.
4. **Recurring Donors:** Scheduled daily/weekly surplus pickups for restaurants, corporate cafeterias, and function halls.
