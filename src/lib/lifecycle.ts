import type { Donation, Profile } from "@/types/annadaan";
import { applyReadTimeExpiry, estimateFoodTotals } from "@/lib/donation-utils";

export type EditableDonationFields = Pick<
  Donation,
  | "eventType"
  | "eventName"
  | "address"
  | "area"
  | "lat"
  | "lng"
  | "contactPerson"
  | "items"
  | "safeUntil"
  | "packagingAvailable"
>;

/**
 * Pure domain transition: edits a posted donation before it is claimed.
 * Throws or returns null if the donation is not in `posted` status or caller is not the donor.
 */
export function applyDonationEdit(
  donation: Donation,
  donorId: string,
  patch: Partial<EditableDonationFields>
): Donation | null {
  const normalized = applyReadTimeExpiry(donation);
  if (normalized.donorId !== donorId || normalized.status !== "posted") {
    return null;
  }

  const nextItems = patch.items ?? normalized.items;
  const { approxMeals, approxKg } = estimateFoodTotals(nextItems);

  return {
    ...normalized,
    ...patch,
    items: nextItems,
    approxMeals,
    approxKg,
  };
}

/**
 * Pure domain transition: atomically claims a `posted` non-expired donation for a verified receiver.
 */
export function applyClaimTransition(
  donation: Donation,
  receiver: Profile,
  peopleToServe: number,
  now = new Date()
): Donation | null {
  if (receiver.role !== "receiver" || receiver.verificationStatus !== "verified") {
    return null;
  }
  const normalized = applyReadTimeExpiry(donation, now);
  if (normalized.status !== "posted") {
    return null;
  }
  return {
    ...normalized,
    status: "claimed",
    claimedById: receiver.id,
    claimedByName: receiver.organizationName || receiver.name,
    claimedByPhone: receiver.phone,
    claimedByAddress: receiver.address,
    claimedByLat: receiver.lat,
    claimedByLng: receiver.lng,
    peopleToServe: Math.max(1, Math.round(peopleToServe || normalized.approxMeals)),
  };
}

/**
 * Pure domain transition: atomically assigns a `claimed` non-expired donation to a verified volunteer.
 */
export function applyAcceptPickupTransition(
  donation: Donation,
  volunteer: Profile,
  now = new Date()
): Donation | null {
  if (volunteer.role !== "volunteer" || volunteer.verificationStatus !== "verified") {
    return null;
  }
  const normalized = applyReadTimeExpiry(donation, now);
  if (normalized.status !== "claimed") {
    return null;
  }
  return {
    ...normalized,
    status: "volunteer_assigned",
    volunteerId: volunteer.id,
    volunteerName: volunteer.name,
    volunteerPhone: volunteer.phone,
  };
}
