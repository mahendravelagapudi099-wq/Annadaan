# Technology Stack: Annadaan

## Frontend & PWA
- **Framework:** Next.js (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS (light & dark mode, custom design tokens)
- **Icons:** `lucide-react`
- **PWA:** Web App Manifest + Service Worker for installability and slow-network/offline resilience
- **Internationalization (i18n):** English (`en`), Telugu (`te`), Hindi (`hi`) with a persistent header/footer `LanguageSwitcher`

## Backend, Auth & Realtime
- **Platform:** Supabase
  - **Auth:** Phone OTP authentication (6-digit OTP, 30s resend cooldown)
  - **Database:** PostgreSQL with Row-Level Security (RLS) policies per user role (`donor`, `receiver`, `volunteer`, `admin`)
  - **Realtime:** Supabase Realtime subscriptions for live donation feeds, status updates, and notifications
  - **Expiry:** Automatic expiration of donations past `safe_until` (scheduled function and/or read-time expiry guard)

## Maps & Notifications
- **Maps:** Leaflet + OpenStreetMap (free, zero API key required) for location pinning and donor/receiver map views
- **Notifications (v1):** In-app notification center + WhatsApp (`wa.me`) deep-link sharing (no paid messaging APIs)

## Tooling & Quality
- **Testing:** Vitest / Playwright (or Jest + React Testing Library) per project workflow
- **Linting & Formatting:** ESLint + TypeScript compiler (`tsc --noEmit`)
