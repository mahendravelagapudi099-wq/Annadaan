# Product Definition: Annadaan

## Vision
**Annadaan** is a mobile-first Progressive Web App (PWA) for Hyderabad, India, that connects surplus food donors (caterers, function halls, restaurants, and event hosts) with registered NGOs, orphanages, and shelters, coordinated by volunteer pickup drivers.

## Target Users & Roles
1. **Donor:** Caterers, function halls, restaurants, or individuals with surplus food.
2. **Receiver:** Verified NGOs, orphanages, or shelters (optional FSSAI/registration number).
3. **Volunteer:** Verified drivers who accept pickups and deliver food from donor to receiver.
4. **Admin:** Verifies receiver/volunteer organizations and monitors platform activity.

## Core Donation Lifecycle
`posted` -> `claimed` -> `volunteer_assigned` -> `picked_up` -> `delivered` -> `completed`
- Also supports `expired` (auto-expired when safe-until time passes) and `cancelled`.
- Every status is displayed as a colored `StatusBadge` and a timeline on the donation detail page.

## Key Features & Pages (MVP)
1. **Landing Page (Public):** Hero ("Don't waste food. Feed someone."), dual role CTAs, animated live impact counters, 3-step "How it works", food safety trust section, footer with language switcher. Redirects authenticated users to their role dashboard.
2. **Login / Signup:** Phone OTP (6 digits, 30s resend timer), first-login role selection & profile setup (with map pin and optional FSSAI/registration number). Receivers and volunteers show "Pending verification" until admin approval.
3. **Donor Dashboard:** Prominent "Post surplus food" CTA, stats (total donations, meals shared), Active/Past tabs with live `DonationCard`s, empty state.
4. **Post Donation (4-Step Form):** Step 1 Event details & map pin; Step 2 Food items (veg/non-veg, quantity/unit, approx. meals); Step 3 Safety & timing (cooked time, safe-until default +4h, packaging, freshness attestation); Step 4 Review & submit. Draft saved locally; notifies verified receivers within configurable radius (default 10 km).
5. **Donation Detail:** Event info, items, red-under-1h `CountdownTimer`, Leaflet map, status timeline, role-specific actions, and phone numbers revealed only after claim.
6. **Receiver Dashboard (Available Food):** List/Map toggle sorted by nearest and soonest-to-expire, filters (distance, veg/non-veg, min quantity), "Claimed by me" tab, live toast for new donations, claim modal ("how many people can you serve").
7. **Volunteer Dashboard (Pickups):** Claimed donations needing pickup with distance, pickup/drop-off addresses, time remaining, and "My pickups" tab.
8. **Active Pickup (Volunteer):** Step-by-step flow: Go to pickup (Google Maps link) -> Confirm food quality (checklist + optional photo) -> Mark picked up -> Go to drop-off -> Mark delivered.
9. **Delivery Confirmation & Feedback:** Receiver confirms receipt, enters people fed, optional rating/note -> status becomes `completed` and updates impact counters.
10. **Notifications:** In-app notification list with unread badges and "Mark all read", plus "Share on WhatsApp" (`wa.me`) deep links.
11. **History & Impact:** Per-user history table, impact summary (meals, kg, events), monthly bar chart.
12. **Profile & Settings:** Edit details, language (English, Telugu, Hindi), notification radius, volunteer availability toggle, logout.
13. **Admin Panel (Desktop-friendly):** Pending receiver/volunteer verification queue (approve/reject with reason), all donations table with filters, stats, and expired flag.

## Hyderabad Seed Data
Sample organizations, donors, volunteers, and donations across Madhapur, Banjara Hills, Secunderabad, Kukatpally, and Gachibowli.
