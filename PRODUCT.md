# Annadaan — Product Truth

**Tagline:** Don't waste food. Feed someone.

Annadaan is a mobile-first Progressive Web App (PWA) for Hyderabad, India, connecting surplus food donors (caterers, function halls, restaurants, event hosts) with verified NGOs, orphanages, and shelters, coordinated by volunteer pickup drivers.

## Roles
- **Donor:** Posts surplus cooked food with safe-until window (default +4h) and pickup pin.
- **Receiver:** Verified NGO/shelter that claims available food within radius and confirms receipt/people fed.
- **Volunteer:** Verified driver who accepts claimed pickups, runs the 5-step quality/pickup/delivery flow.
- **Admin:** Verifies pending receivers and volunteers and monitors all donations and expired flags.

## Core Invariants
- Lifecycle: `posted -> claimed -> volunteer_assigned -> picked_up -> delivered -> completed` (+ `expired`, `cancelled`).
- Privacy: Donor and receiver phone numbers remain masked until a donation is claimed.
- Safety: Mandatory freshness attestation on post and quality checklist on pickup.
- Languages: English (`en`), Telugu (`te`), Hindi (`hi`).
