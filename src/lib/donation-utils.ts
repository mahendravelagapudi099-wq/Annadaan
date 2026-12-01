import type { Donation, DonationItem, DonationStatus } from "@/types/annadaan";

/**
 * Estimates approximate meals and kg from donation items.
 * Heuristic: 1 plate ≈ 1 meal (0.35 kg), 1 kg ≈ 3 meals, 1 packet ≈ 1 meal (0.35 kg).
 */
export function estimateFoodTotals(items: DonationItem[]): { approxMeals: number; approxKg: number } {
  let approxMeals = 0;
  let approxKg = 0;

  for (const item of items) {
    const qty = Math.max(0, Number(item.quantity) || 0);
    if (item.unit === "kg") {
      approxKg += qty;
      approxMeals += Math.round(qty * 3);
    } else {
      approxMeals += Math.round(qty);
      approxKg += qty * 0.35;
    }
  }

  return {
    approxMeals,
    approxKg: Math.round(approxKg * 10) / 10,
  };
}

/**
 * Computes default safe-until ISO string (cookedAt + 4 hours).
 */
export function computeDefaultSafeUntil(cookedAtIso: string): string {
  const date = new Date(cookedAtIso);
  if (Number.isNaN(date.getTime())) {
    return new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString();
  }
  return new Date(date.getTime() + 4 * 60 * 60 * 1000).toISOString();
}

/**
 * Read-time expiry guard: marks `posted` or `claimed` donations as `expired` once `safeUntil` passes.
 */
export function applyReadTimeExpiry(donation: Donation, now = new Date()): Donation {
  const expirableStatuses: DonationStatus[] = ["posted", "claimed"];
  if (!expirableStatuses.includes(donation.status)) {
    return donation;
  }
  if (new Date(donation.safeUntil).getTime() <= now.getTime()) {
    return { ...donation, status: "expired" };
  }
  return donation;
}

/**
 * Phone numbers are only revealed after a donation has been claimed (or to admins / the owner).
 */
export function canRevealPhone(status: DonationStatus, isOwnerOrAdmin: boolean): boolean {
  if (isOwnerOrAdmin) return true;
  return ["claimed", "volunteer_assigned", "picked_up", "delivered", "completed"].includes(status);
}

export function maskPhone(phone: string): string {
  if (!phone) return "Hidden until claimed";
  return `${phone.slice(0, 4)}••••${phone.slice(-2)}`;
}

export const DONATION_TIMELINE_STEPS: DonationStatus[] = [
  "posted",
  "claimed",
  "volunteer_assigned",
  "picked_up",
  "delivered",
  "completed",
];
