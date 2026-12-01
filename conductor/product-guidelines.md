# Product Guidelines: Annadaan

## Tone & UX Principles
- **Feel:** Warm, trustworthy, hopeful, community-driven.
- **Mobile-First:** Primary experience designed for mobile screens; minimum `48px` touch targets on all interactive controls; simple, clear language.
- **Accessibility:** Labels on all form inputs, WCAG AA contrast, keyboard navigable.
- **Resilience:** Every list includes loading skeletons, empty states with clear CTAs, and error states with a retry button. Works reliably on slow networks as an installable PWA.

## Visual Design System
### Colors
- **Primary (Fresh Green):** `#2E7D32` (hover `#1B5E20`, light tint `#E8F5E9`)
- **Accent (Saffron):** `#F59E0B` (light tint `#FEF3C7`)
- **Background:** `#FFF8EE` (cream); **Cards:** `#FFFFFF`
- **Text:** `#1F2937` (primary), `#6B7280` (secondary); **Borders:** `#E5E7EB`
- **Status:** Success `#16A34A`, Warning `#D97706`, Urgent/Error `#DC2626`, Info `#2563EB`
- **Themes:** Support both light mode and dark mode.

### Typography
- **Headings:** `Poppins`
- **Body:** `Inter`
- **Local Scripts (i18n):** `Noto Sans Telugu` (Telugu), `Noto Sans Devanagari` (Hindi)

### Surface & Iconography
- Rounded corners (`12px`–`16px`), soft shadows, friendly icons via `lucide-react`.

## Shared Component Standards
Standardize UI around reusable components: `Button` (primary/secondary/danger + loading state), `Card`, `StatusBadge`, `CountdownTimer`, `Modal`, `Toast`, `EmptyState`, `Skeleton`, `LanguageSwitcher`, `BottomNav` (mobile) / TopNav (desktop), `MapView`, `DonationCard`, `StepProgress`.

## Food Safety & Privacy Rules
- Display a clear food safety notice on both the Post Donation and Active Pickup screens.
- Enforce privacy: donor/receiver phone numbers remain hidden until a donation is claimed.
