import type { AppNotification, Donation, Profile } from "@/types/annadaan";

/* eslint-disable @typescript-eslint/no-explicit-any */
export function mapDbProfile(row: any): Profile {
  return {
    id: row.id,
    phone: row.phone ?? "",
    name: row.name ?? "",
    organizationName: row.organization_name ?? "",
    role: row.role,
    verificationStatus: row.verification_status ?? "pending",
    rejectionReason: row.rejection_reason ?? undefined,
    fssaiOrRegNumber: row.fssai_or_reg_number ?? undefined,
    address: row.address ?? "",
    area: row.area ?? "Madhapur",
    lat: Number(row.lat ?? 17.4126),
    lng: Number(row.lng ?? 78.4398),
    language: row.language ?? "en",
    notificationRadiusKm: Number(row.notification_radius_km ?? 10),
    isAvailable: Boolean(row.is_available ?? true),
    createdAt: row.created_at ?? new Date().toISOString(),
  };
}

export function mapDbDonation(row: any): Donation {
  return {
    id: row.id,
    donorId: row.donor_id,
    donorName: row.contact_person ?? "",
    donorOrgName: row.donor_org_name || row.contact_person || "Donor",
    donorPhone: row.donor_phone ?? "",
    eventType: row.event_type,
    eventName: row.event_name,
    address: row.address,
    area: row.area,
    lat: Number(row.lat),
    lng: Number(row.lng),
    contactPerson: row.contact_person,
    items: Array.isArray(row.items) ? row.items : [],
    approxMeals: Number(row.approx_meals ?? 0),
    approxKg: Number(row.approx_kg ?? 0),
    cookedAt: row.cooked_at,
    safeUntil: row.safe_until,
    packagingAvailable: Boolean(row.packaging_available),
    freshnessConfirmed: Boolean(row.freshness_confirmed),
    status: row.status,
    claimedById: row.claimed_by_id ?? undefined,
    claimedByName: row.claimed_by_name ?? undefined,
    claimedByPhone: row.claimed_by_phone ?? undefined,
    claimedByAddress: row.claimed_by_address ?? undefined,
    claimedByLat: row.claimed_by_lat != null ? Number(row.claimed_by_lat) : undefined,
    claimedByLng: row.claimed_by_lng != null ? Number(row.claimed_by_lng) : undefined,
    peopleToServe: row.people_to_serve != null ? Number(row.people_to_serve) : undefined,
    volunteerId: row.volunteer_id ?? undefined,
    volunteerName: row.volunteer_name ?? undefined,
    volunteerPhone: row.volunteer_phone ?? undefined,
    pickedUpAt: row.picked_up_at ?? undefined,
    deliveredAt: row.delivered_at ?? undefined,
    completedAt: row.completed_at ?? undefined,
    peopleFed: row.people_fed != null ? Number(row.people_fed) : undefined,
    rating: row.rating != null ? Number(row.rating) : undefined,
    feedbackNote: row.feedback_note ?? undefined,
    qualityChecklistDone: Boolean(row.quality_checklist_done),
    pickupPhotoUrl: row.pickup_photo_url ?? undefined,
    createdAt: row.created_at,
  };
}

export function mapDbNotification(row: any): AppNotification {
  return {
    id: row.id,
    userId: row.user_id,
    donationId: row.donation_id ?? undefined,
    type: row.type,
    title: row.title,
    body: row.body,
    isRead: Boolean(row.is_read),
    createdAt: row.created_at,
  };
}
